import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Seo } from '../features/seo/Seo';
import { certifications, pentestLabUrl } from '../data/pentest';
import { Block, Bullets, FaqList, SITE, faqLd } from './CtfGuidePages';

/* Two pages written to be found in search and by AI assistants:
     /capt   CAPT: Certified Associate Penetration Tester
     /cppt   CPPT: Certified Professional Penetration Tester
   The courses, labs and exams run on the Pentest Lab (pentestlab.cyberhx.com); these pages describe them
   and send people there. Facts follow the Pentest Lab (src/content/captProgram.ts, access.ts, certMeta.ts there).
   Plain text, no interactivity, so the prerendered HTML carries everything. */

const capt = certifications.find((c) => c.code === 'CAPT')!;
const cppt = certifications.find((c) => c.code === 'CPPT')!;
const CREDS = 'https://creds.cyberhx.com';

type Faq = { q: string; a: string };

const crumb = (name: string, path: string) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'CyberHx', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Certifications', item: `${SITE}/certifications` },
    { '@type': 'ListItem', position: 3, name, item: SITE + path },
  ],
});

const courseLd = (o: { code: string; title: string; description: string; path: string; usd: number; level: string; workload: string; skills: string[]; enroll: string }) => ({
  '@context': 'https://schema.org',
  '@type': 'Course',
  name: `${o.code}: ${o.title}`,
  courseCode: o.code,
  description: o.description,
  url: SITE + o.path,
  image: `${SITE}/certs/${o.code.toLowerCase()}-badge.webp`,
  inLanguage: 'en',
  educationalLevel: o.level,
  teaches: o.skills,
  educationalCredentialAwarded: `${o.code} (${o.title}) certificate, issued and verified on creds.cyberhx.com`,
  provider: { '@type': 'Organization', name: 'CyberHx', url: SITE },
  offers: { '@type': 'Offer', category: 'Paid', price: o.usd, priceCurrency: 'USD', availability: 'https://schema.org/InStock', url: o.enroll },
  hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'Online', courseWorkload: o.workload, location: { '@type': 'VirtualLocation', url: o.enroll } },
});

function CertHero({ code, title, badge, lead, facts, enroll }: { code: string; title: string; badge: string; lead: string; facts: [string, string][]; enroll: string }) {
  return (
    <section className="border-b border-white/[0.06] pb-14 pt-28 sm:pb-20 sm:pt-36">
      <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="text-[14px] text-white/45">
          <Link to="/" className="hover:text-white">CyberHx</Link> <span aria-hidden="true">/</span>{' '}
          <Link to="/certifications" className="hover:text-white">Certifications</Link> <span aria-hidden="true">/</span> <span className="text-white/70">{code}</span>
        </nav>
        <div className="mt-6 flex flex-col-reverse gap-6 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="font-display text-4xl leading-[1.05] sm:text-6xl">{code}: {title}</h1>
          <img src={badge} alt={`${code} certification badge`} width={120} height={120} className="h-24 w-24 shrink-0 sm:h-[120px] sm:w-[120px]" />
        </div>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-white/65 sm:text-xl sm:leading-9">{lead}</p>
        <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-4">
          {facts.map(([k, v]) => (
            <div key={k} className="bg-ink p-4">
              <dt className="text-[12px] font-semibold uppercase tracking-[0.12em] text-white/45">{k}</dt>
              <dd className="mt-1 text-[17px] font-semibold text-white">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a href={enroll} className="btn btn-lime">Get {code} on the Pentest Lab <ArrowRight size={17} /></a>
          <Link to="/certifications" className="text-[15px] font-semibold text-white/75 underline underline-offset-4 hover:text-white">Compare CAPT and CPPT</Link>
        </div>
      </div>
    </section>
  );
}

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-white/[0.08]">
      <table className="w-full min-w-[520px] text-left text-[15.5px]">
        <thead className="bg-white/[0.04] text-[13px] uppercase tracking-[0.08em] text-white/50">
          <tr>{head.map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-white/[0.06]">
          {rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} className={`px-4 py-3 align-top ${j === 0 ? 'font-semibold text-white' : 'text-white/65'}`}>{c}</td>)}</tr>)}
        </tbody>
      </table>
    </div>
  );
}

function CertCta({ code, enroll, other }: { code: string; enroll: string; other: { code: string; path: string } }) {
  return (
    <section className="mx-auto max-w-4xl px-5 pb-28 pt-6 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-white/[0.08] bg-gradient-to-b from-[#0c1324] to-[#080d1a] p-7 sm:p-10">
        <h2 className="font-display text-3xl sm:text-4xl">Start {code} today</h2>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-white/60">Sign up on the CyberHx Pentest Lab, open the course and begin with the first module. You can pay in US dollars, or in rupees from India.</p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a href={enroll} className="btn btn-lime">Get {code} <ArrowRight size={17} /></a>
          <Link to={other.path} className="text-[15px] font-semibold text-white/75 underline underline-offset-4 hover:text-white">See {other.code} instead</Link>
        </div>
      </div>
    </section>
  );
}

/* ───────── /capt ───────── */

const CAPT_PATH = '/capt';
const CAPT_ENROLL = `${pentestLabUrl}/capt`;
const CAPT_DESC = `CAPT (Certified Associate Penetration Tester) is a hands-on penetration testing certification by CyberHx: 14 daily lab assessments, then a 6-hour final exam. USD ${capt.usd}, 1 year of access.`;

const CAPT_DAYS: [string, string][] = [
  ['Reconnaissance and information gathering', 'OSINT, DNS enumeration, port scanning, service fingerprinting'],
  ['Web server misconfigurations', 'Directory listing, default credentials, information leakage'],
  ['SQL injection', 'Error-based and UNION-based extraction'],
  ['Cross-site scripting (XSS)', 'Reflected, stored and DOM-based XSS, filter bypass'],
  ['Command injection', 'Detection, chaining operators, blind injection, reverse shells'],
  ['Authentication bypass and broken access control', 'IDOR, forced browsing, JWT weaknesses'],
  ['Server-side request forgery (SSRF)', 'Internal services, cloud metadata, bypasses'],
  ['File upload vulnerabilities', 'Extension and content-type bypass, web shells'],
  ['Server-side template injection (SSTI)', 'Engine identification and escalation to code execution'],
  ['Credential reuse and lateral movement', 'Turning one credential into access to other systems'],
  ['Linux privilege escalation', 'SUID, cron jobs, sudo misconfigurations, LinPEAS'],
  ['Sensitive data exposure and secrets', 'API keys in JavaScript, git history and public collections'],
  ['Chaining vulnerabilities', 'Combining small findings into a critical attack path'],
  ['Pentest reporting', 'Report structure, CVSS scoring, impact and remediation'],
];

const CAPT_FAQ: Faq[] = [
  { q: 'What is the CAPT certification?', a: `CAPT stands for Certified Associate Penetration Tester. It is a beginner-level, hands-on penetration testing certification by CyberHx. You learn web and network pentesting in 14 modules, prove each one in a daily lab assessment, and then pass a 6-hour final exam.` },
  { q: 'How much does CAPT cost?', a: `CAPT costs USD ${capt.usd}, a one-time payment that gives 1 year of access to the modules, labs and exam. Learners in India can pay the same price in rupees.` },
  { q: 'How does the CAPT exam work?', a: 'CAPT has two parts. Part 1 is 14 daily assessments: each day you open your own lab machine, capture a flag and upload a short pentest report as a PDF, within 24 hours. Part 2 is a 6-hour final exam with four sections worth 100 points: a vulnerability chain (30), a live industry challenge (30), theory questions (20) and a speed test (20). The final exam opens only after all 14 days are complete.' },
  { q: 'What is the passing score for CAPT?', a: 'You need 70 out of 100 in the final exam. You get two attempts. If both fail, the enrollment ends and you can buy CAPT again to restart.' },
  { q: 'What happens if I miss a day?', a: 'Each daily assessment has its own 24-hour clock that starts when it opens for you. If the clock runs out, you restart that day with a fresh lab and a new flag. If you do not complete the next day within 24 hours of it opening, your progress goes back to Day 1. Once all 14 days are complete, that progress is kept for good.' },
  { q: 'Who is CAPT for?', a: 'Students and beginners who know basic Linux and networking and want their first real, practical step into offensive security. No earlier certification is needed.' },
  { q: 'How do I get and verify the CAPT certificate?', a: `When you pass, you get the CAPT badge on the Pentest Lab, and the certificate is emailed to you. Anyone can verify it on ${CREDS.replace('https://', '')}.` },
  { q: 'Can AI tools solve the CAPT labs for me?', a: 'Every learner works on their own lab machine with its own flag, and each day also needs a written report of how you found the issue. The exam uses live targets and timed challenges, so the score reflects your own skill.' },
];

export function CaptPage() {
  return (
    <>
      <Seo
        title="CAPT Certification: Certified Associate Penetration Tester | CyberHx"
        description={CAPT_DESC}
        path={CAPT_PATH}
        keywords="CAPT certification, CAPT exam, Certified Associate Penetration Tester, CAPT certificate, beginner penetration testing certification, hands-on pentest certification, CyberHx CAPT"
        jsonLd={[
          courseLd({ code: 'CAPT', title: capt.title, description: CAPT_DESC, path: CAPT_PATH, usd: capt.usd, level: 'Beginner', workload: 'P14D', skills: CAPT_DAYS.map((d) => d[0]), enroll: CAPT_ENROLL }),
          faqLd(CAPT_FAQ),
          crumb('CAPT', CAPT_PATH),
        ]}
      />
      <CertHero
        code="CAPT"
        title={capt.title}
        badge={capt.badge}
        lead="A hands-on penetration testing certification for beginners. Learn recon, web attacks and privilege escalation, hack your own lab machine every day for 14 days, then prove it in a 6-hour final exam."
        facts={[['Price', `USD ${capt.usd}`], ['Access', '1 year'], ['Level', 'Beginner'], ['Format', '14 labs + 6-hour exam']]}
        enroll={CAPT_ENROLL}
      />

      <Block title="What is CAPT?">
        <p>CAPT stands for Certified Associate Penetration Tester. It is CyberHx's entry-level pentest certification, and it is built around practice, not slides. Each topic comes with a study module, a quiz and a lab machine that is yours alone.</p>
        <p>You find the vulnerability, capture the flag and write it up the way a real pentester would. After 14 days of this, a 6-hour final exam checks that you can do it on your own, end to end.</p>
      </Block>

      <Block title="What you learn: the 14 assessments">
        <p>One assessment a day, in this order:</p>
        <Table head={['Day and topic', 'What you practise']} rows={CAPT_DAYS.map(([t, d], i) => [`${i + 1}. ${t}`, d])} />
      </Block>

      <Block title="How the CAPT exam works">
        <p><strong className="text-white">Part 1: 14 daily assessments.</strong> Each day you open your own lab, submit the flag and upload a short PDF report with findings, severity, steps to reproduce, evidence and remediation.</p>
        <Bullets items={[
          'Each day has its own 24-hour clock, starting when it opens for you. There is no fixed time of day.',
          'Miss the clock and you restart that day with a fresh lab and a new flag.',
          'Leave the next day untouched for 24 hours and your progress goes back to Day 1. All 14 days complete is a permanent checkpoint.',
        ]} />
        <p><strong className="text-white">Part 2: the 6-hour final exam.</strong> It opens after all 14 days are complete.</p>
        <Table head={['Section', 'Points', 'What it tests']} rows={[
          ['Vulnerability chain', '30', 'One target, end to end: a multi-step attack path. Partial credit per step.'],
          ['Live industry challenge', '30', 'A simulated company network with unknown issues and no hints. Flag-based.'],
          ['Theory', '20', 'Scenario questions on methodology, severity scoring, remediation, ethics and law.'],
          ['Speed test', '20', 'Four timed challenges on live servers. Points drop with the time taken.'],
        ]} />
        <p>The pass mark is 70 out of 100. You get two attempts.</p>
      </Block>

      <Block title="What you get">
        <Bullets items={[
          '14 study modules with quizzes',
          '14 hands-on daily labs, each with its own flag',
          'The 6-hour final exam',
          'The CAPT badge on your Pentest Lab profile, plus XP and ranks',
          <>A certificate by email that anyone can verify on <a href={CREDS} className="text-lime underline underline-offset-4">creds.cyberhx.com</a></>,
          '1 year of access from the day you buy',
        ]} />
      </Block>

      <Block title="CAPT or CPPT?">
        <p>Start with CAPT if you are new to penetration testing. Choose <Link to="/cppt" className="text-lime underline underline-offset-4">CPPT</Link> if you already know the basics and want advanced exploitation, Active Directory attacks and professional reporting.</p>
      </Block>

      <FaqList title="CAPT questions" faq={CAPT_FAQ} />
      <CertCta code="CAPT" enroll={CAPT_ENROLL} other={{ code: 'CPPT', path: '/cppt' }} />
    </>
  );
}

/* ───────── /cppt ───────── */

const CPPT_PATH = '/cppt';
const CPPT_ENROLL = `${pentestLabUrl}/cppt`;
const CPPT_DESC = `CPPT (Certified Professional Penetration Tester) is an advanced penetration testing certification by CyberHx: web exploitation, privilege escalation, Active Directory attacks and professional reporting. USD ${cppt.usd}, lifetime access.`;

const CPPT_TOPICS: [string, string][] = [
  ['Advanced web exploitation', 'XSS, SQL injection, LFI and other web application attacks, with Burp Suite'],
  ['Exploitation', 'Using Metasploit and manual exploits against vulnerable services'],
  ['Privilege escalation', 'From a low-privilege shell to full control on Linux and Windows'],
  ['Active Directory attacks', 'Attacking a Windows domain, the way real company networks are breached'],
  ['Network penetration testing', 'Finding and exploiting weaknesses across a network'],
  ['Professional reporting', 'Pentest reports with CVSS scoring and proof-of-concept evidence'],
];

const CPPT_FAQ: Faq[] = [
  { q: 'What is the CPPT certification?', a: 'CPPT stands for Certified Professional Penetration Tester. It is an intermediate-to-advanced penetration testing certification by CyberHx, covering advanced web exploitation, Linux and Windows privilege escalation, Active Directory attacks and professional reporting.' },
  { q: 'How much does CPPT cost?', a: `CPPT costs USD ${cppt.usd}, a one-time payment with lifetime access to the course. Learners in India can pay the same price in rupees.` },
  { q: 'How is CPPT structured?', a: 'The course is a set of modules grouped in sections. Each section ends with a test, and you need 70% to unlock the next one. Finish every module to complete the course.' },
  { q: 'How long does CPPT take?', a: 'The course is 60+ hours of material. Because access is lifetime, you can go at your own pace.' },
  { q: 'Who is CPPT for?', a: 'People who already know the basics of penetration testing, for example after CAPT, and want to work at a professional level, including on Active Directory and Windows networks.' },
  { q: 'Do I need CAPT before CPPT?', a: 'No. CAPT is not required. If you are new to penetration testing, starting with CAPT will make CPPT much easier.' },
  { q: 'How do I get and verify the CPPT certificate?', a: `When you complete the course, you get the CPPT badge on the Pentest Lab, and the certificate is emailed to you. Anyone can verify it on ${CREDS.replace('https://', '')}.` },
];

export function CpptPage() {
  return (
    <>
      <Seo
        title="CPPT Certification: Certified Professional Penetration Tester | CyberHx"
        description={CPPT_DESC}
        path={CPPT_PATH}
        keywords="CPPT, CPPT certification, CPPT exam, Certified Professional Penetration Tester, Active Directory pentest course, advanced penetration testing certification, CyberHx CPPT"
        jsonLd={[
          courseLd({ code: 'CPPT', title: cppt.title, description: CPPT_DESC, path: CPPT_PATH, usd: cppt.usd, level: 'Intermediate to advanced', workload: 'PT60H', skills: CPPT_TOPICS.map((t) => t[0]), enroll: CPPT_ENROLL }),
          faqLd(CPPT_FAQ),
          crumb('CPPT', CPPT_PATH),
        ]}
      />
      <CertHero
        code="CPPT"
        title={cppt.title}
        badge={cppt.badge}
        lead="An advanced penetration testing certification for people who know the basics and want to work like a professional: advanced web exploitation, privilege escalation, Active Directory attacks and reports a client would accept."
        facts={[['Price', `USD ${cppt.usd}`], ['Access', 'Lifetime'], ['Level', 'Intermediate to advanced'], ['Course', '60+ hours']]}
        enroll={CPPT_ENROLL}
      />

      <Block title="What is CPPT?">
        <p>CPPT stands for Certified Professional Penetration Tester. It is the professional-level certification on the CyberHx Pentest Lab, for learners who are past the basics and want to handle real targets: web applications, Linux and Windows hosts, and Active Directory domains.</p>
        <p>The course ends where real engagements end: with a professional report, scored with CVSS and backed by proof-of-concept evidence.</p>
      </Block>

      <Block title="What you learn">
        <Table head={['Topic', 'What it covers']} rows={CPPT_TOPICS} />
        <p>Practice targets on the Pentest Lab are mapped to MITRE ATT&amp;CK, so you see how each technique fits into a real attack.</p>
      </Block>

      <Block title="How CPPT works">
        <Bullets items={[
          'Study the modules in order, at your own pace.',
          'Each section ends with a test. Score 70% to unlock the next section.',
          'Finish every module to complete the course and earn CPPT.',
        ]} />
      </Block>

      <Block title="What you get">
        <Bullets items={[
          'Lifetime access to every CPPT module',
          'Gated section tests',
          'Active Directory modules and Burp Suite practice',
          'Practice targets mapped to MITRE ATT&CK',
          'The CPPT badge on your Pentest Lab profile, plus XP and ranks',
          <>A certificate by email that anyone can verify on <a href={CREDS} className="text-lime underline underline-offset-4">creds.cyberhx.com</a></>,
        ]} />
      </Block>

      <Block title="CPPT or CAPT?">
        <p>Choose CPPT if you already know recon, common web vulnerabilities and basic exploitation. If you are new to penetration testing, start with <Link to="/capt" className="text-lime underline underline-offset-4">CAPT</Link>: it is built for beginners and has daily hands-on labs.</p>
      </Block>

      <FaqList title="CPPT questions" faq={CPPT_FAQ} />
      <CertCta code="CPPT" enroll={CPPT_ENROLL} other={{ code: 'CAPT', path: '/capt' }} />
    </>
  );
}
