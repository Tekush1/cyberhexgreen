import { Link } from 'react-router-dom';
import { ArrowRight, Server } from 'lucide-react';
import page from '../content/ctfdAlternatives';
import { CTF_CATEGORIES } from '../data/ctfCategories';
import { ArticleView } from '../components/categories/ArticleView';
import { CompareArt } from '../components/categories/CompareArt';

/* /ctfd-alternatives: CTF platforms compared. Text in src/content/ctfdAlternatives.ts (prices checked 16 Dec 2026);
   layout shared with /what-is-a-ctf. Main button goes to /host-your-ctf. */

export default function CtfdAlternativesPage() {
  return (
    <ArticleView
      p={page}
      path="/ctfd-alternatives"
      crumbs={[{ label: 'Home', to: '/', ld: 'CyberHx' }, { label: 'CTF guides', to: '/guides' }, { label: 'CTFd alternatives' }]}
      eyebrow={{ Icon: Server, text: 'For organizers · Platforms compared' }}
      art={<CompareArt />}
      about="Capture the flag (cybersecurity)"
      event={{ eyebrow: 'Free CTF · Beyond the Earth 2027', title: 'See the CyberHx platform live at Beyond the Earth', toc: 'See a CTF live' }}
      more={{ title: 'The nine categories in Beyond the Earth', cats: CTF_CATEGORIES }}
      cta={(
        <div className="cg-btns">
          <Link to="/host-your-ctf" className="cg-btn">Host your CTF with CyberHx <ArrowRight size={17} aria-hidden /></Link>
          <a href="#at-a-glance" className="cg-btn cg-btn-ghost">See the comparison</a>
        </div>
      )}
    />
  );
}
