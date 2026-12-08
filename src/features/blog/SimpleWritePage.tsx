import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ImagePlus, Loader2 } from 'lucide-react';
import { Seo } from '../seo/Seo';
import Markdown from './Markdown';
import { cleanUrl, explain, listCategories, submitForReview, uploadFile, type Draft } from './api';
import { excerptFrom, readTime, wordCount } from './utils';

/* /blog/write for community writers: the simple editor.
   One screen: cover (optional), title, and a body where what you type is what readers see. Photos go in with one tap,
   a paste or a drop, and upload on their own. Tools sit in one bar at the bottom, within thumb reach on a phone.
   "Send" asks for three things: name, email, category. The post is stored as markdown, like every other post
   (htmlToMd below), so the reader page and the admin editor need no change.
   Admins, and anyone who opens /blog/write?advanced=1, get the full markdown editor (EditorPage). */

const KEY = 'cx-blog-simple-v1';
const FALLBACK_CATS = ['CTF Writeups', 'Tutorials', 'Web Security', 'Mobile Security', 'Malware Analysis', 'Scam Alert', 'Fraud Investigation', 'Social Engineering', 'Email Security', 'Blockchain & Web3', 'News & Updates'];
const ALLOWED = new Set(['P', 'DIV', 'BR', 'H2', 'H3', 'STRONG', 'B', 'EM', 'I', 'A', 'UL', 'OL', 'LI', 'BLOCKQUOTE', 'PRE', 'CODE', 'FIGURE', 'IMG', 'FIGCAPTION', 'SPAN']);

/* ── the editor's HTML → markdown ── */
function inline(node: Node): string {
  let out = '';
  node.childNodes.forEach((n) => {
    if (n.nodeType === 3) { out += (n.textContent || '').replace(/ /g, ' '); return; }
    if (n.nodeType !== 1) return;
    const el = n as HTMLElement, t = el.tagName, inner = inline(el);
    if (t === 'BR') out += '\n';
    else if (!inner.trim()) out += inner;
    else if (t === 'STRONG' || t === 'B') out += `**${inner.trim()}**${/\s$/.test(inner) ? ' ' : ''}`;
    else if (t === 'EM' || t === 'I') out += `*${inner.trim()}*${/\s$/.test(inner) ? ' ' : ''}`;
    else if (t === 'CODE') out += `\`${inner}\``;
    else if (t === 'A') { const href = cleanUrl(el.getAttribute('href') || ''); out += href ? `[${inner.replace(/[[\]]/g, '')}](${href})` : inner; }
    else out += inner;
  });
  return out;
}
export function htmlToMd(root: HTMLElement): string {
  const blocks: string[] = [];
  root.childNodes.forEach((n) => {
    if (n.nodeType === 3) { const t = (n.textContent || '').trim(); if (t) blocks.push(t); return; }
    if (n.nodeType !== 1) return;
    const el = n as HTMLElement, t = el.tagName;
    if (t === 'FIGURE') {
      const img = el.querySelector('img'), url = img?.dataset.url || '';
      if (!url) return;                                   // still uploading, or failed
      const cap = (el.querySelector('input')?.value || el.querySelector('figcaption')?.textContent || '').trim().replace(/[[\]]/g, '');
      blocks.push(`![${cap}](${url})`);
    } else if (t === 'H2' || t === 'H3') { const s = inline(el).trim(); if (s) blocks.push(`## ${s}`); }
    else if (t === 'UL' || t === 'OL') {
      const items = Array.from(el.children).map((li, i) => `${t === 'OL' ? `${i + 1}.` : '-'} ${inline(li).trim().replace(/\n+/g, ' ')}`).filter((x) => x.length > 3);
      if (items.length) blocks.push(items.join('\n'));
    } else if (t === 'BLOCKQUOTE') { const s = inline(el).trim(); if (s) blocks.push(s.split('\n').map((l) => `> ${l}`).join('\n')); }
    else if (t === 'PRE') { const s = (el.textContent || '').replace(/\n+$/, ''); if (s.trim()) blocks.push('```\n' + s + '\n```'); }
    else if (el.querySelector(':scope > ul, :scope > ol, :scope > h2, :scope > h3, :scope > blockquote, :scope > pre, :scope > figure, :scope > div, :scope > p')) {
      const s = htmlToMd(el); if (s) blocks.push(s);          // a wrapper the browser put around other blocks
    }
    else { const s = inline(el).trim(); if (s) blocks.push(s.replace(/\n/g, '  \n')); }
  });
  return blocks.join('\n\n');
}

type Saved = { title: string; cover: string; html: string; name: string; email: string; category: string; summary: string; link: string; avatar?: string };
const readSaved = (): Saved | null => { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch { return null; } };

export default function SimpleWritePage() {
  const [params] = useSearchParams();
  const eventSlug = params.get('event') || '';
  const start = useRef(readSaved()).current;

  const bodyRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLTextAreaElement>(null);
  const photoInput = useRef<HTMLInputElement>(null);
  const coverInput = useRef<HTMLInputElement>(null);
  const avatarInput = useRef<HTMLInputElement>(null);
  const lastRange = useRef<Range | null>(null);
  const saveTimer = useRef(0);

  const [title, setTitle] = useState(start?.title || '');
  const [cover, setCover] = useState(start?.cover || '');
  const [md, setMd] = useState('');
  const [uploads, setUploads] = useState(0);
  const [status, setStatus] = useState(start && (start.title || start.html) ? 'Draft restored' : 'Draft saves by itself');
  const [notice, setNotice] = useState('');
  const [preview, setPreview] = useState(false);
  const [linkOpen, setLinkOpen] = useState(false);
  const [linkUrl, setLinkUrl] = useState('');
  const [marks, setMarks] = useState<Record<string, boolean>>({});
  const [drag, setDrag] = useState(false);

  const [sheet, setSheet] = useState(false);
  const [name, setName] = useState(start?.name || '');
  const [email, setEmail] = useState(start?.email || '');
  const [category, setCategory] = useState(start?.category || (eventSlug ? 'CTF Writeups' : ''));
  const [summary, setSummary] = useState(start?.summary || '');
  const [link, setLink] = useState(start?.link || '');
  const [avatar, setAvatar] = useState(start?.avatar || '');
  const [avatarBusy, setAvatarBusy] = useState(false);
  const [cats, setCats] = useState<string[]>(FALLBACK_CATS);
  const [problems, setProblems] = useState<string[]>([]);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  /* everything the timer needs, without re-creating the DOM handlers on each keystroke */
  const live = useRef({ title, cover, name, email, category, summary, link, avatar });
  live.current = { title, cover, name, email, category, summary, link, avatar };

  const sync = useCallback(() => {
    const el = bodyRef.current;
    if (!el) return;
    setMd(htmlToMd(el));
    setStatus('Saving…');
    window.clearTimeout(saveTimer.current);
    saveTimer.current = window.setTimeout(() => {
      const c = el.cloneNode(true) as HTMLElement;
      c.querySelectorAll('figure').forEach((f) => {
        const img = f.querySelector('img'), url = img?.dataset.url;
        if (!url) { f.remove(); return; }
        const cap = f.querySelector('input')?.value || '';
        f.innerHTML = ''; f.removeAttribute('class'); f.removeAttribute('contenteditable');
        const i = document.createElement('img'); i.src = url; f.appendChild(i);
        if (cap) { const fc = document.createElement('figcaption'); fc.textContent = cap; f.appendChild(fc); }
      });
      try { localStorage.setItem(KEY, JSON.stringify({ ...live.current, html: c.innerHTML } satisfies Saved)); setStatus('Saved on this device'); }
      catch { setStatus('Could not save a draft on this device'); }
    }, 500);
  }, []);

  /* ── photos ── */
  const makeFigure = useCallback((src: string, url: string, caption = '') => {
    const f = document.createElement('figure'); f.className = 'sw-fig'; f.contentEditable = 'false';
    const img = document.createElement('img'); img.src = src; img.alt = caption; if (url) img.dataset.url = url; else f.classList.add('is-busy');
    const row = document.createElement('div'); row.className = 'sw-fig-row';
    const cap = document.createElement('input'); cap.type = 'text'; cap.maxLength = 140; cap.value = caption; cap.placeholder = 'Add a caption (optional)'; cap.setAttribute('aria-label', 'Photo caption');
    cap.addEventListener('input', () => { img.alt = cap.value; sync(); });
    const mk = (label: string, text: string, fn: () => void) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = text; b.setAttribute('aria-label', label); b.addEventListener('click', fn); return b; };
    row.append(cap,
      mk('Move photo up', '↑', () => { const p = f.previousElementSibling; if (p) f.parentNode?.insertBefore(f, p); sync(); }),
      mk('Move photo down', '↓', () => { const n = f.nextElementSibling; if (n) f.parentNode?.insertBefore(n, f); sync(); }),
      mk('Remove photo', '✕', () => { f.remove(); sync(); }));
    f.append(img, row);
    return f;
  }, [sync]);

  const addPhotos = useCallback((list: FileList | File[] | null | undefined) => {
    const el = bodyRef.current;
    const files = Array.from(list ?? []).filter((f) => f.type.startsWith('image/'));
    if (!el || !files.length) return;
    let after: Node | null = lastRange.current ? lastRange.current.endContainer : null;
    while (after && after.parentNode !== el) after = after.parentNode;
    files.forEach((file) => {
      const local = URL.createObjectURL(file);
      const f = makeFigure(local, '');
      if (after && after.parentNode === el) el.insertBefore(f, after.nextSibling); else el.appendChild(f);
      after = f;
      if (!f.nextSibling) { const p = document.createElement('p'); p.appendChild(document.createElement('br')); el.appendChild(p); }
      setUploads((n) => n + 1);
      uploadFile(file, false)
        .then((up) => { const img = f.querySelector('img')!; img.dataset.url = up.url; f.classList.remove('is-busy'); })
        .catch((err) => { f.remove(); setNotice(`${file.name}: ${explain(err)}`); })
        .finally(() => { setUploads((n) => n - 1); URL.revokeObjectURL(local); sync(); });
    });
    (after as HTMLElement | null)?.scrollIntoView({ block: 'center', behavior: 'smooth' });
    sync();
  }, [makeFigure, sync]);

  const setCoverFrom = (file?: File | null) => {
    if (!file || !file.type.startsWith('image/')) return;
    setUploads((n) => n + 1);
    uploadFile(file, false).then((up) => setCover(up.url)).catch((err) => setNotice(`Cover: ${explain(err)}`)).finally(() => setUploads((n) => n - 1));
  };

  const setAvatarFrom = (file?: File | null) => {
    if (!file || !file.type.startsWith('image/')) return;
    setAvatarBusy(true); setUploads((n) => n + 1);
    uploadFile(file, false).then((up) => setAvatar(up.url)).catch((err) => setProblems([`Photo: ${explain(err)}`])).finally(() => { setAvatarBusy(false); setUploads((n) => n - 1); });
  };

  /* ── first load: put a saved draft back, safely ── */
  useEffect(() => {
    const el = bodyRef.current;
    if (!el) return;
    if (start?.html) {
      const tmp = document.createElement('div'); tmp.innerHTML = start.html;
      tmp.querySelectorAll('*').forEach((n) => {
        if (!ALLOWED.has(n.tagName)) { n.replaceWith(...Array.from(n.childNodes)); return; }
        Array.from(n.attributes).forEach((a) => { if (!(n.tagName === 'A' && a.name === 'href') && !(n.tagName === 'IMG' && a.name === 'src')) n.removeAttribute(a.name); });
        if (n.tagName === 'A' && !cleanUrl(n.getAttribute('href') || '')) n.replaceWith(...Array.from(n.childNodes));
      });
      tmp.querySelectorAll('figure').forEach((f) => {
        const src = f.querySelector('img')?.getAttribute('src') || '';
        if (!/^https:\/\//.test(src)) { f.remove(); return; }
        f.replaceWith(makeFigure(src, src, f.querySelector('figcaption')?.textContent || ''));
      });
      tmp.querySelectorAll('img').forEach((i) => { if (!i.closest('figure')) i.remove(); });
      el.replaceChildren(...Array.from(tmp.childNodes));
      setMd(htmlToMd(el));
    }
    try { document.execCommand('defaultParagraphSeparator', false, 'p'); } catch { /* older browsers */ }
    listCategories().then((c) => { if (c.length) setCats(c.map((x) => x.name)); }).catch(() => undefined);
    const t = titleRef.current; if (t) { t.style.height = 'auto'; t.style.height = `${t.scrollHeight}px`; }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => { sync(); /* title, cover or a send field changed */ }, [title, cover, name, email, category, summary, link, avatar, sync]);

  /* ── selection: remember the cursor, light up the active tools ── */
  useEffect(() => {
    const inBlock = (tag: string) => { let n: Node | null = getSelection()?.anchorNode ?? null; while (n && n !== bodyRef.current) { if (n.nodeName === tag) return true; n = n.parentNode; } return false; };
    const onSel = () => {
      const s = getSelection(), el = bodyRef.current;
      if (!s || !el || !s.rangeCount || !el.contains(s.anchorNode)) return;
      lastRange.current = s.getRangeAt(0).cloneRange();
      let bold = false, italic = false, list = false;
      try { bold = document.queryCommandState('bold'); italic = document.queryCommandState('italic'); list = document.queryCommandState('insertUnorderedList'); } catch { /* not supported */ }
      setMarks({ bold: bold && !inBlock('H2'), italic, list, H2: inBlock('H2'), BLOCKQUOTE: inBlock('BLOCKQUOTE'), PRE: inBlock('PRE') });
    };
    document.addEventListener('selectionchange', onSel);
    return () => document.removeEventListener('selectionchange', onSel);
  }, []);

  const focusBody = () => {
    const el = bodyRef.current; if (!el) return;
    el.focus();
    if (lastRange.current) { const s = getSelection(); s?.removeAllRanges(); s?.addRange(lastRange.current); }
  };
  const cmd = (name: string) => { focusBody(); document.execCommand(name); sync(); };
  const block = (tag: 'H2' | 'BLOCKQUOTE' | 'PRE') => { focusBody(); document.execCommand('formatBlock', false, marks[tag] ? 'p' : tag.toLowerCase()); sync(); };
  const addLink = (e: FormEvent) => {
    e.preventDefault();
    const u = cleanUrl(linkUrl);
    if (!u) { setNotice('That link does not look right. Paste the full address.'); return; }
    focusBody();
    if (getSelection()?.isCollapsed) document.execCommand('insertHTML', false, `<a href="${u.replace(/"/g, '&quot;')}">${u.replace(/</g, '&lt;')}</a>&nbsp;`);
    else document.execCommand('createLink', false, u);
    setLinkUrl(''); setLinkOpen(false); sync();
  };

  /* ── drop photos anywhere on the page ── */
  useEffect(() => {
    let depth = 0;
    const hasFiles = (e: DragEvent) => !!e.dataTransfer && Array.from(e.dataTransfer.types).includes('Files');
    const enter = (e: DragEvent) => { if (hasFiles(e)) { depth++; setDrag(true); } };
    const leave = () => { depth = Math.max(0, depth - 1); if (!depth) setDrag(false); };
    const over = (e: DragEvent) => { if (hasFiles(e)) e.preventDefault(); };
    const drop = (e: DragEvent) => { if (!hasFiles(e)) return; e.preventDefault(); depth = 0; setDrag(false); addPhotos(e.dataTransfer?.files); };
    addEventListener('dragenter', enter); addEventListener('dragleave', leave); addEventListener('dragover', over); addEventListener('drop', drop);
    return () => { removeEventListener('dragenter', enter); removeEventListener('dragleave', leave); removeEventListener('dragover', over); removeEventListener('drop', drop); };
  }, [addPhotos]);

  useEffect(() => { setProblems([]); }, [name, email, category, link]);

  useEffect(() => { if (!notice) return; const t = setTimeout(() => setNotice(''), 5000); return () => clearTimeout(t); }, [notice]);
  useEffect(() => {
    if (!sheet) return;
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setSheet(false); };
    addEventListener('keydown', esc);
    return () => removeEventListener('keydown', esc);
  }, [sheet]);

  const words = wordCount(md);

  const send = async (e: FormEvent) => {
    e.preventDefault();
    const p: string[] = [];
    if (title.trim().length < 5) p.push('a title');
    if (words < 30) p.push('at least 30 words in the post');
    if (name.trim().length < 2) p.push('your name');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) p.push('a valid email');
    if (!category) p.push('a category');
    if (link.trim() && !cleanUrl(link)) p.push('a full LinkedIn or website address (or leave it empty)');
    if (uploads) p.push('a moment for your photos to finish uploading');
    setProblems(p);
    if (p.length) return;
    const content = bodyRef.current ? htmlToMd(bodyRef.current) : md;
    const draft: Draft = {
      title, excerpt: summary.trim() || excerptFrom(content), content, cover_image: cover, category, tags: [],
      author_name: name, author_role: '', author_avatar: avatar, author_bio: '', author_url: link, difficulty: '', event_slug: eventSlug, slug: '', featured: false,
    };
    setSending(true);
    try {
      await submitForReview(draft, email);
      try { localStorage.removeItem(KEY); } catch { /* ignore */ }
      window.clearTimeout(saveTimer.current);
      setSheet(false); setSent(true); window.scrollTo({ top: 0 });
    } catch (err) {
      setProblems([explain(err)]);
    } finally {
      setSending(false);
    }
  };

  const writeAnother = () => {
    setTitle(''); setCover(''); setSummary(''); setMd(''); setSent(false); setProblems([]);
    requestAnimationFrame(() => { bodyRef.current?.replaceChildren(); titleRef.current?.focus(); });
  };

  if (sent) {
    return (
      <div className="min-h-screen bg-ink px-5 pb-24 pt-28 text-center text-white">
        <img src="/mascots/blog/published.webp" width={480} height={480} alt="" className="mx-auto h-52 w-52" />
        <h1 className="font-display mt-4 text-4xl sm:text-5xl">Sent for review.</h1>
        <p className="mx-auto mt-4 max-w-md leading-7 text-muted">Thanks for writing for CyberHx. An editor reads every post before it goes live. We will email you at <span className="text-white">{email}</span> once it is published.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button type="button" className="btn btn-lime" onClick={writeAnother}>Write another</button>
          <Link to="/blog" className="btn btn-ghost">Back to the blog</Link>
        </div>
      </div>
    );
  }

  const tool = (on?: boolean) => `sw-tool${on ? ' is-on' : ''}`;
  const keep = (e: React.MouseEvent) => e.preventDefault();          // a tap on a tool must not drop the text selection

  return (
    <div className="sw min-h-screen bg-ink pb-40 pt-16 text-white sm:pt-[72px]">
      <style>{CSS}</style>
      <Seo title="Write a post · CyberHx Blog" description="Write for the CyberHx blog. Add photos with one tap and send your post for review." path="/blog/write" noindex />

      {/* The site header is 64/72px tall and moves down by --ann-h while the announcement strip shows. */}
      <div className="sticky top-[calc(4rem+var(--ann-h,0px))] z-40 border-b-2 border-line bg-ink/95 backdrop-blur sm:top-[calc(72px+var(--ann-h,0px))]">
        <div className="mx-auto flex h-14 max-w-3xl items-center gap-2 px-4">
          {preview
            ? <button type="button" onClick={() => setPreview(false)} className="flex flex-none items-center gap-1.5 py-2 text-sm font-semibold"><ArrowLeft size={16} /> Keep writing</button>
            : <Link to="/blog" className="flex flex-none items-center gap-1.5 py-2 text-sm font-semibold"><ArrowLeft size={16} /> Blog</Link>}
          <span role="status" className="ml-auto min-w-0 truncate text-[13px] text-muted">{uploads ? `Uploading ${uploads} photo${uploads > 1 ? 's' : ''}…` : preview ? 'This is how readers will see it' : status}</span>
          {!preview && <button type="button" onClick={() => setPreview(true)} className="btn btn-ghost !h-10 flex-none !px-4 text-sm">Preview</button>}
          <button type="button" onClick={() => { setProblems([]); setSheet(true); }} className="btn btn-lime !h-10 flex-none !px-4 text-sm">Send</button>
        </div>
      </div>

      {notice && <p role="alert" className="mx-auto mt-4 max-w-3xl px-4"><span className="block rounded-xl border-2 border-red-400/50 px-4 py-3 text-sm font-semibold text-red-300">{notice}</span></p>}

      {/* The editor stays mounted under the preview, so nothing typed is lost when switching. */}
      <div className="mx-auto max-w-3xl px-4" hidden={preview}>
        {cover ? (
          <div className="relative mt-5 overflow-hidden rounded-2xl">
            <img src={cover} alt="Cover" className="block max-h-[340px] w-full object-cover" />
            <div className="absolute bottom-2.5 right-2.5 flex gap-2">
              <button type="button" className="sw-pill" onClick={() => coverInput.current?.click()}>Change</button>
              <button type="button" className="sw-pill" onClick={() => setCover('')}>Remove</button>
            </div>
          </div>
        ) : (
          <button type="button" onClick={() => coverInput.current?.click()} className="sw-cover">
            + Add a cover photo<small>Optional. It shows at the top of your post.</small>
          </button>
        )}

        <textarea
          ref={titleRef} rows={1} maxLength={140} value={title} placeholder="Title" aria-label="Title" className="sw-title"
          onChange={(e) => { setTitle(e.target.value); e.target.style.height = 'auto'; e.target.style.height = `${e.target.scrollHeight}px`; }}
          onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); bodyRef.current?.focus(); } }}
        />
        <div
          ref={bodyRef} className="sw-body" contentEditable suppressContentEditableWarning role="textbox" aria-multiline="true" aria-label="Your post"
          data-ph="Start writing here. Tap Photo below to add pictures."
          onInput={sync}
          onPaste={(e) => {
            if (e.clipboardData.files.length) { e.preventDefault(); addPhotos(e.clipboardData.files); return; }
            e.preventDefault(); document.execCommand('insertText', false, e.clipboardData.getData('text/plain'));     // pasted text arrives clean
          }}
        />
        <p className="mt-2 text-sm text-muted">{words} {words === 1 ? 'word' : 'words'}{words ? ` · about ${readTime(md)} min read` : ''}</p>
        <p className="mt-6 text-sm text-muted">Prefer markdown, tags and more settings? <Link to="/blog/write?advanced=1" className="underline underline-offset-4">Open the advanced editor</Link>.</p>
      </div>

      {preview && (
        <article className="mx-auto max-w-3xl px-4">
          {cover && <img src={cover} alt="" className="mt-6 block max-h-[380px] w-full rounded-2xl object-cover" />}
          <h1 className="font-display mt-6 text-4xl leading-tight sm:text-5xl">{title.trim() || 'Untitled post'}</h1>
          <p className="mt-3 flex items-center gap-2.5 text-sm text-muted">{avatar && <img src={avatar} alt="" className="h-8 w-8 rounded-full object-cover" />}{name.trim() || 'Your name'} · {readTime(md)} min read</p>
          {md.trim() ? <Markdown>{md}</Markdown> : <p className="mt-10 rounded-2xl border-2 border-dashed border-line p-7 text-center text-muted">Nothing here yet. Go back and write a few lines.</p>}
        </article>
      )}

      {!preview && (
        <div className="sw-tools">
          {linkOpen && (
            <form className="sw-link" onSubmit={addLink}>
              <input type="url" inputMode="url" autoFocus value={linkUrl} onChange={(e) => setLinkUrl(e.target.value)} placeholder="Paste a link, for example https://…" aria-label="Link address" />
              <button type="submit" className="btn btn-lime !h-11 !px-4">Add</button>
            </form>
          )}
          <div role="toolbar" aria-label="Writing tools">
            <button type="button" className="sw-tool sw-photo" onClick={() => photoInput.current?.click()}><ImagePlus size={19} aria-hidden /> Photo</button>
            <span className="sw-sep" aria-hidden />
            <button type="button" className={tool(marks.bold)} aria-pressed={!!marks.bold} aria-label="Bold" onMouseDown={keep} onClick={() => cmd('bold')}>B</button>
            <button type="button" className={tool(marks.italic)} aria-pressed={!!marks.italic} aria-label="Italic" style={{ fontStyle: 'italic' }} onMouseDown={keep} onClick={() => cmd('italic')}>I</button>
            <button type="button" className={tool(marks.H2)} aria-pressed={!!marks.H2} aria-label="Heading" onMouseDown={keep} onClick={() => block('H2')}>H</button>
            <button type="button" className={tool(marks.list)} aria-pressed={!!marks.list} aria-label="Bullet list" onMouseDown={keep} onClick={() => cmd('insertUnorderedList')}>•—</button>
            <button type="button" className={tool(marks.BLOCKQUOTE)} aria-pressed={!!marks.BLOCKQUOTE} aria-label="Quote" onMouseDown={keep} onClick={() => block('BLOCKQUOTE')}>❝</button>
            <button type="button" className={tool(marks.PRE)} aria-pressed={!!marks.PRE} aria-label="Code block" style={{ fontFamily: 'ui-monospace,monospace', fontSize: 14 }} onMouseDown={keep} onClick={() => block('PRE')}>&lt;/&gt;</button>
            <button type="button" className={tool(linkOpen)} aria-label="Link" style={{ fontSize: 14.5, textDecoration: 'underline', textUnderlineOffset: 3 }} onMouseDown={keep} onClick={() => setLinkOpen((v) => !v)}>Link</button>
          </div>
        </div>
      )}

      <input ref={photoInput} type="file" accept="image/jpeg,image/png,image/webp,image/gif" multiple hidden onChange={(e) => { addPhotos(e.target.files); e.target.value = ''; }} />
      <input ref={coverInput} type="file" accept="image/jpeg,image/png,image/webp,image/gif" hidden onChange={(e) => { setCoverFrom(e.target.files?.[0]); e.target.value = ''; }} />
      <input ref={avatarInput} type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={(e) => { setAvatarFrom(e.target.files?.[0]); e.target.value = ''; }} />
      {drag && !preview && <div className="sw-drop">Drop your photos here</div>}

      {sheet && (
        <div className="sw-scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) setSheet(false); }}>
          <form className="sw-sheet" role="dialog" aria-modal="true" aria-labelledby="sw-sheet-h" onSubmit={send} noValidate>
            <h2 id="sw-sheet-h" className="font-display text-3xl">Almost done</h2>
            <p className="mt-1.5 text-[15px] text-muted">Three quick things, then an editor reviews your post.</p>
            <div className="sw-who">
              <button type="button" className="sw-avatar" onClick={() => avatarInput.current?.click()} aria-label={avatar ? 'Change your photo' : 'Add your photo'}>
                {avatar ? <img src={avatar} alt="" /> : avatarBusy ? <Loader2 size={20} className="animate-spin" /> : <ImagePlus size={20} aria-hidden />}
              </button>
              <div className="min-w-0 flex-1">
                <label className="sw-f !mt-0" htmlFor="sw-name">Your name<input id="sw-name" autoFocus autoComplete="name" maxLength={80} value={name} onChange={(e) => setName(e.target.value)} placeholder="Shown on the post" /></label>
              </div>
            </div>
            <p className="mt-2 text-[13px] text-muted">
              {avatar ? <>Your photo shows next to your name. <button type="button" className="underline underline-offset-2" onClick={() => setAvatar('')}>Remove it</button></> : 'Tap the circle to add your photo. Optional.'}
            </p>
            <label className="sw-f" htmlFor="sw-email">Your email<input id="sw-email" type="email" inputMode="email" autoComplete="email" maxLength={120} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Stays private. We write to you here." /></label>
            <fieldset className="sw-f">
              <legend>What is it about?</legend>
              <div className="sw-cats">
                {cats.map((c) => (
                  <label key={c}><input type="radio" name="sw-cat" checked={category === c} onChange={() => setCategory(c)} /><span>{c}</span></label>
                ))}
              </div>
            </fieldset>
            <details className="mt-4">
              <summary className="cursor-pointer text-[14.5px] font-semibold text-muted">More options (not needed)</summary>
              <label className="sw-f" htmlFor="sw-sum">Short summary<textarea id="sw-sum" rows={2} maxLength={240} value={summary} onChange={(e) => setSummary(e.target.value)} placeholder="Leave empty and we use your first lines." /></label>
              <label className="sw-f" htmlFor="sw-link">Your LinkedIn or website<input id="sw-link" inputMode="url" maxLength={200} value={link} onChange={(e) => setLink(e.target.value)} placeholder="linkedin.com/in/your-name" /></label>
            </details>
            {problems.length > 0 && <p role="alert" className="mt-4 rounded-xl border-2 border-red-400/60 px-4 py-3 text-[14.5px] font-semibold text-red-300">{problems.length === 1 && !/^(a |at |your )/.test(problems[0]) ? problems[0] : `Still needed: ${problems.join(', ')}.`}</p>}
            <div className="mt-5 flex gap-2.5">
              <button type="button" className="btn btn-ghost flex-none" onClick={() => setSheet(false)}>Back</button>
              <button type="submit" className="btn btn-lime flex-1 whitespace-nowrap" disabled={sending}>{sending ? <><Loader2 size={17} className="animate-spin" /> Sending…</> : 'Send for review'}</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

const CSS = `
.sw-cover{margin-top:20px;display:block;width:100%;border-radius:18px;border:2px dashed var(--line);padding:20px;text-align:center;font-weight:600;font-size:15.5px;color:var(--muted);cursor:pointer}
.sw-cover:hover{border-color:currentColor}
.sw-cover small{display:block;margin-top:2px;font-weight:500;font-size:13.5px}
.sw-pill{height:36px;padding:0 13px;border-radius:10px;background:rgba(10,12,16,.78);color:#fff;font-weight:600;font-size:13.5px}
.sw-title{display:block;width:100%;margin-top:22px;padding:0;border:0;background:transparent;resize:none;overflow:hidden;font-family:var(--font-display,inherit);font-weight:800;font-size:clamp(28px,7vw,40px);line-height:1.12;letter-spacing:-.025em;color:inherit}
.sw-title:focus,.sw-body:focus{outline:none}
.sw-title::placeholder{color:var(--muted);opacity:.7}
.sw-body{min-height:42vh;margin-top:14px;font-size:18px;line-height:1.7;overflow-wrap:anywhere}
.sw-body:empty::before{content:attr(data-ph);color:var(--muted);opacity:.7}
.sw-body p,.sw-body div{margin:0 0 .9em}
.sw-body h2,.sw-body h3{margin:1.2em 0 .4em;font-weight:800;font-size:26px;line-height:1.2;letter-spacing:-.02em}
.sw-body blockquote{margin:1em 0;padding:4px 0 4px 16px;border-left:4px solid var(--lime);color:var(--muted)}
.sw-body pre{margin:1em 0;padding:14px 16px;border-radius:12px;background:#0b1020;color:#e6edf3;font:500 14.5px/1.55 ui-monospace,SFMono-Regular,Menlo,monospace;white-space:pre-wrap}
.sw-body a{text-decoration:underline;text-decoration-color:var(--lime);text-decoration-thickness:2px;text-underline-offset:3px}
.sw-body ul,.sw-body ol{margin:0 0 .9em;padding-left:1.3em;list-style:disc}
.sw-body ol{list-style:decimal}
.sw-fig{margin:1.1em 0;border-radius:16px;overflow:hidden;border:2px solid var(--line)}
.sw-fig img{display:block;width:100%;height:auto}
.sw-fig.is-busy img{opacity:.45}
.sw-fig-row{display:flex;gap:6px;padding:8px;align-items:center}
.sw-fig-row input{flex:1;min-width:0;height:38px;padding:0 10px;border-radius:9px;border:1px solid transparent;background:transparent;font-size:14.5px;color:inherit}
.sw-fig-row input:focus{border-color:var(--line);outline:none}
.sw-fig-row button{flex:none;width:38px;height:38px;border-radius:9px;border:1px solid var(--line);font-size:16px;line-height:1}
.sw-fig-row button:hover{border-color:currentColor}
.sw-tools{position:fixed;left:0;right:0;bottom:0;z-index:45;padding:10px 12px calc(10px + env(safe-area-inset-bottom,0px));pointer-events:none}
.sw-tools>div,.sw-link{pointer-events:auto;max-width:720px;margin:0 auto;display:flex;align-items:center;gap:4px;padding:6px;border-radius:18px;background:var(--panel);border:2px solid var(--line);box-shadow:0 18px 40px -18px rgba(0,0,0,.6)}
.sw-tools>div{overflow-x:auto;scrollbar-width:none}
.sw-link{margin-bottom:8px;gap:8px;padding:8px}
.sw-link input{flex:1;min-width:0;height:44px;padding:0 12px;border-radius:10px;border:2px solid var(--line);background:transparent;font-size:16px;color:inherit}
.sw-tool{flex:none;min-width:44px;height:44px;padding:0 10px;border-radius:12px;font-weight:700;font-size:16px}
.sw-tool:hover{background:rgba(128,128,128,.16)}
.sw-tool.is-on{background:var(--lime);color:#0b1203}
.sw-photo{display:inline-flex;align-items:center;gap:8px;padding:0 16px;background:var(--lime);color:#0b1203;font-size:15.5px}
.sw-photo:hover{background:var(--lime);filter:brightness(1.06)}
.sw-sep{flex:none;width:1px;height:26px;background:var(--line);margin:0 4px}
.sw-drop{position:fixed;inset:12px;z-index:60;border-radius:24px;border:3px dashed var(--lime);background:rgba(6,10,22,.82);color:#fff;display:grid;place-items:center;font-weight:800;font-size:26px;pointer-events:none}
.sw-scrim{position:fixed;inset:0;z-index:70;background:rgba(4,6,12,.62);display:grid;align-items:end;justify-items:center}
.sw-sheet{width:100%;max-width:520px;max-height:92vh;overflow-y:auto;background:var(--panel);border-radius:24px 24px 0 0;padding:22px 18px calc(22px + env(safe-area-inset-bottom,0px))}
@media(min-width:640px){.sw-scrim{align-items:center;padding:16px}.sw-sheet{border-radius:24px;padding:26px;border:2px solid var(--line)}}
.sw-who{margin-top:16px;display:flex;gap:14px;align-items:flex-end}
.sw-avatar{flex:none;width:64px;height:64px;border-radius:50%;border:2px dashed var(--line);display:grid;place-items:center;overflow:hidden;color:var(--muted)}
.sw-avatar:hover{border-color:var(--lime)}
.sw-avatar img{width:100%;height:100%;object-fit:cover}
.sw-f{display:block;margin:16px 0 0;padding:0;border:0;font-weight:600;font-size:14.5px}
.sw-f legend{padding:0;margin-bottom:6px}
.sw-f>input,.sw-f>textarea{display:block;width:100%;margin-top:6px;height:50px;padding:0 14px;border-radius:12px;border:2px solid var(--line);background:transparent;font-size:16px;font-weight:400;color:inherit}
.sw-f>textarea{height:auto;padding:12px 14px;resize:none;line-height:1.5}
.sw-f>input:focus,.sw-f>textarea:focus{outline:none;border-color:var(--lime)}
.sw-cats{display:flex;flex-wrap:wrap;gap:8px}
.sw-cats label{position:relative}
.sw-cats input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}
.sw-cats span{display:block;padding:9px 14px;border-radius:999px;border:2px solid var(--line);font-size:14.5px;font-weight:600}
.sw-cats input:checked+span{background:var(--lime);color:#0b1203;border-color:var(--lime)}
.sw-cats input:focus-visible+span{outline:2px solid var(--lime);outline-offset:2px}
`;
