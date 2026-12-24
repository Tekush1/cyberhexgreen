import { Suspense, lazy, useEffect, useState } from 'react';
import { BLOG_SECTIONS } from '../shared/blogSections';
import { LocaleSync } from './i18n/LocaleSync';
import { LANGS } from './i18n/locales';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { LoadingSpinner } from './components/shared/LoadingSpinner';
import { HiringBanner } from './components/HiringBanner';
import { retryImport } from './lib/chunkReload';

// Lazy load pages
const HomePage = lazy(retryImport(() => import('./pages/HomePage').then(module => ({ default: module.HomePage }))));
const AboutPage = lazy(retryImport(() => import('./pages/AboutPage').then(module => ({ default: module.AboutPage }))));
const PrizesPage = lazy(retryImport(() => import('./pages/PrizesPage').then(module => ({ default: module.PrizesPage }))));
const EventsPage = lazy(retryImport(() => import('./pages/EventsPage')));
const CompaniesPage = lazy(retryImport(() => import('./pages/CompaniesPage')));
const ReviewsPage = lazy(retryImport(() => import('./pages/ReviewsPage')));
const AmbassadorsPage = lazy(retryImport(() => import('./pages/AmbassadorsPage')));
const HowToOrganizeCtfPage = lazy(retryImport(() => import('./pages/CtfGuidePages').then((m) => ({ default: m.HowToOrganizeCtfPage }))));
const LearnByPath = lazy(retryImport(() => import('./pages/LearnPage').then((m) => ({ default: m.LearnByPath }))));
const LearnHubPage = lazy(retryImport(() => import('./pages/LearnPage').then((m) => ({ default: m.LearnHubPage }))));
const CaptPage = lazy(retryImport(() => import('./pages/CertPages').then((m) => ({ default: m.CaptPage }))));
const CpptPage = lazy(retryImport(() => import('./pages/CertPages').then((m) => ({ default: m.CpptPage }))));
const LowCostCtfPage = lazy(retryImport(() => import('./pages/CtfGuidePages').then((m) => ({ default: m.LowCostCtfPage }))));
const GuideByPath = lazy(retryImport(() => import('./pages/CtfGuides').then((m) => ({ default: m.GuideByPath }))));
const GuidesHubPage = lazy(retryImport(() => import('./pages/CtfGuides').then((m) => ({ default: m.GuidesHubPage }))));
const UniversitiesPage = lazy(retryImport(() => import('./pages/UniversitiesPage')));
const PricingPage = lazy(retryImport(() => import('./pages/PricingPage')));
const AcademyPage = lazy(retryImport(() => import('./pages/AcademyPage')));
const ContactPage = lazy(retryImport(() => import('./pages/ContactPage').then(module => ({ default: module.ContactPage }))));
const BecomeMentorPage = lazy(retryImport(() => import('./pages/BecomeMentorPage').then(module => ({ default: module.BecomeMentorPage }))));
const BookSessionPage = lazy(retryImport(() => import('./pages/BookSessionPage').then(module => ({ default: module.BookSessionPage }))));
const RegistrationPage = lazy(retryImport(() => import('./pages/RegistrationPage').then(module => ({ default: module.default }))));
const BlogPage = lazy(retryImport(() => import('./features/blog/BlogListPage')));
const BlogPostPage = lazy(retryImport(() => import('./features/blog/BlogPostPage')));
const BlogEditorPage = lazy(retryImport(() => import('./features/blog/EditorPage')));
const BlogWritePage = lazy(retryImport(() => import('./features/blog/WritePage')));
const BlogAuthorPage = lazy(retryImport(() => import('./features/blog/AuthorPage')));
const BlogFeedbackPage = lazy(retryImport(() => import('./features/blog/FeedbackPage')));
const BlogWritersPage = lazy(retryImport(() => import('./features/blog/WritersPage')));
const AdminPage = lazy(retryImport(() => import('./pages/AdminPage').then(module => ({ default: module.default }))));
const EventDetailPage = lazy(retryImport(() => import('./pages/EventDetailPage').then(module => ({ default: module.default }))));
const CertificationsPage = lazy(retryImport(() => import('./pages/CertificationsPage').then(module => ({ default: module.CertificationsPage }))));
const ResponsibleDisclosurePage = lazy(retryImport(() => import('./pages/ResponsibleDisclosurePage')));
const HallOfFamePage = lazy(retryImport(() => import('./pages/HallOfFamePage')));
const PrivacyPolicyPage = lazy(retryImport(() => import('./pages/PrivacyPolicyPage')));
const TermsOfServicePage = lazy(retryImport(() => import('./pages/TermsOfServicePage')));
const EventLeaderboardPage = lazy(retryImport(() => import('./pages/EventLeaderboardPage')));
const PassVerifyPage = lazy(retryImport(() => import('./pages/PassVerifyPage')));
const PassPage = lazy(retryImport(() => import('./pages/PassPage')));
const EventSlugRoute = lazy(retryImport(() => import('./pages/EventRegistrationPage')));
const GrandFinalePage = lazy(retryImport(() => import('./pages/GrandFinalePage')));
const CategoryPage = lazy(retryImport(() => import('./pages/CategoryPage')));
const WhatIsCtfPage = lazy(retryImport(() => import('./pages/WhatIsCtfPage')));
const BugBountyRoadmapPage = lazy(retryImport(() => import('./pages/BugBountyRoadmapPage')));
const PartnershipPage = lazy(retryImport(() => import('./pages/PartnershipPage')));
const CtfCalendarPage = lazy(retryImport(() => import('./pages/CtfCalendarPage')));
const HolidayHackingPage = lazy(retryImport(() => import('./pages/HolidayHackingPage')));
const CtfdAlternativesPage = lazy(retryImport(() => import('./pages/CtfdAlternativesPage')));
const CampusPartnersPage = lazy(retryImport(() => import('./pages/CampusPartnersPage')));
const SantaPage = lazy(retryImport(() => import('./pages/SantaPage')));
const NotFoundPage = lazy(retryImport(() => import('./pages/NotFoundPage')));
const CollaborationsPage = lazy(retryImport(() => import('./pages/CollaborationsPage')));
const BookInterviewPage = lazy(retryImport(() => import('./pages/BookInterviewPage')));
const UnsubscribePage = lazy(retryImport(() => import('./pages/UnsubscribePage')));
const HostYourCTF = lazy(retryImport(() => import('./pages/HostYourCTF')));
const HiringPopup = lazy(retryImport(() => import('./components/HiringPopup').then(m => ({ default: m.HiringPopup }))));

// Scroll to top on page change, or to #section when the link carries a hash.
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    let tries = 0;
    const id = hash.slice(1);
    const timer = window.setInterval(() => {
      const el = document.getElementById(id);
      if (el || ++tries > 30) {
        window.clearInterval(timer);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
    return () => window.clearInterval(timer);
  }, [pathname, hash]);
  return null;
}

/** Everything inside the router. The browser wraps it in BrowserRouter (App below);
    the build-time prerender (src/entry-server.tsx) wraps it in StaticRouter. */
// The translated marketing pages: the same components under /es/…, /fr/… (src/i18n).
const LOCALIZED_PAGES: [string, () => JSX.Element][] = [
  ['/', () => <HomePage />],
  ['/pricing', () => <PricingPage />],
  ['/events', () => <EventsPage />],
  ['/academy', () => <AcademyPage />],
  ['/universities', () => <UniversitiesPage />],
  ['/companies', () => <CompaniesPage />],
  ['/certifications', () => <CertificationsPage />],
];

export function AppShell() {
  const [isHiringPopupOpen, setIsHiringPopupOpen] = useState(false);

  const closeHiringPopup = () => setIsHiringPopupOpen(false);

  return (
    <>
      <ScrollManager />
      <LocaleSync />
      <div className="min-h-screen bg-dark-300 flex flex-col">
        <Navigation />
        <main className="flex-grow" style={{ paddingTop: 'var(--ann-h, 0px)' }}>
          <Suspense fallback={<LoadingSpinner />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              {/* Blog */}
              <Route path="/blog" element={<BlogPage />} />
              {/* Sections are pages of their own (shared/blogSections.ts); they must come before /blog/:slug. */}
              {BLOG_SECTIONS.map((s) => (
                <Route key={s.slug} path={`/blog/${s.slug}`} element={<BlogPage section={s.slug} />} />
              ))}
              <Route path="/blog/writers" element={<BlogWritersPage />} />
              <Route path="/blog/write" element={<BlogWritePage />} />
              <Route path="/blog/edit/:id" element={<BlogEditorPage />} />
              <Route path="/blog/author/:slug" element={<BlogAuthorPage />} />
              <Route path="/blog/feedback" element={<BlogFeedbackPage />} />
              <Route path="/blog/:slug" element={<BlogPostPage />} />
              <Route path="/prizes" element={<PrizesPage />} />
              <Route path="/collaborations" element={<CollaborationsPage />} />
              <Route path="/gallery" element={<EventsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/companies" element={<CompaniesPage />} />
              <Route path="/reviews" element={<ReviewsPage />} />
              <Route path="/pricing" element={<PricingPage />} />
              <Route path="/academy" element={<AcademyPage />} />
              <Route path="/universities" element={<UniversitiesPage />} />
              <Route path="/colleges" element={<UniversitiesPage />} />
              <Route path="/university" element={<UniversitiesPage />} />
              <Route path="/ambassadors" element={<AmbassadorsPage />} />
              <Route path="/ambassador" element={<AmbassadorsPage />} />
              <Route path="/campus-ambassador" element={<AmbassadorsPage />} />
              <Route path="/become-mentor" element={<BecomeMentorPage />} />
              <Route path="/book-session" element={<BookSessionPage />} />
              <Route path="/register" element={<RegistrationPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="/events" element={<EventsPage />} />
              <Route path="/events/:slug" element={<EventDetailPage />} />
              <Route path="/certifications" element={<CertificationsPage />} />
              <Route path="/book-interview" element={<BookInterviewPage />} />
              <Route path="/meet/:code" element={<BookInterviewPage />} />
              {/* Security pages */}
              <Route path="/responsible-disclosure" element={<ResponsibleDisclosurePage />} />
              <Route path="/hall-of-fame" element={<HallOfFamePage />} />
              {/* Legal pages */}
              <Route path="/privacy" element={<PrivacyPolicyPage />} />
              <Route path="/terms" element={<TermsOfServicePage />} />
              {/* 404 */}
              <Route path="/host-your-ctf" element={<HostYourCTF />} />
              <Route path="/how-to-organize-a-ctf" element={<HowToOrganizeCtfPage />} />
              <Route path="/low-cost-ctf" element={<LowCostCtfPage />} />
              <Route path="/capt" element={<CaptPage />} />
              <Route path="/cppt" element={<CpptPage />} />
              <Route path="/learn" element={<LearnHubPage />} />
              <Route path="/how-to-start-ctf" element={<LearnByPath path="/how-to-start-ctf" />} />
              <Route path="/pentest-tools" element={<LearnByPath path="/pentest-tools" />} />
              <Route path="/mitre-attack-lab" element={<LearnByPath path="/mitre-attack-lab" />} />
              <Route path="/capt-exam" element={<LearnByPath path="/capt-exam" />} />
              <Route path="/space-security-ctf" element={<LearnByPath path="/space-security-ctf" />} />
              <Route path="/penetration-testing-cost" element={<LearnByPath path="/penetration-testing-cost" />} />
              <Route path="/ctf-categories" element={<Navigate to="/ctf-challenge-categories" replace />} />
              <Route path="/ctf-categories/:slug" element={<CategoryPage />} />
              <Route path="/guides" element={<GuidesHubPage />} />
              <Route path="/what-is-a-ctf" element={<WhatIsCtfPage />} />
              <Route path="/bug-bounty-roadmap" element={<BugBountyRoadmapPage />} />
              <Route path="/partnership" element={<PartnershipPage />} />
              <Route path="/ctf-calendar" element={<CtfCalendarPage />} />
              <Route path="/holiday-hacking-challenges" element={<HolidayHackingPage />} />
              <Route path="/ctfd-alternatives" element={<CtfdAlternativesPage />} />
              <Route path="/campus-partners" element={<CampusPartnersPage />} />
              <Route path="/santa" element={<SantaPage />} />
              <Route path="/ctf-checklist" element={<GuideByPath path="/ctf-checklist" />} />
              <Route path="/ctf-formats" element={<GuideByPath path="/ctf-formats" />} />
              <Route path="/ctf-challenge-categories" element={<GuideByPath path="/ctf-challenge-categories" />} />
              <Route path="/ai-proof-ctf-challenges" element={<GuideByPath path="/ai-proof-ctf-challenges" />} />
              <Route path="/ctf-anti-cheat" element={<GuideByPath path="/ctf-anti-cheat" />} />
              <Route path="/ctf-rules-template" element={<GuideByPath path="/ctf-rules-template" />} />
              <Route path="/ctf-sponsorship" element={<GuideByPath path="/ctf-sponsorship" />} />
              <Route path="/college-ctf" element={<GuideByPath path="/college-ctf" />} />
              <Route path="/corporate-ctf" element={<GuideByPath path="/corporate-ctf" />} />
              <Route path="/unsubscribe" element={<UnsubscribePage />} />
              {LANGS.flatMap((l) =>
                LOCALIZED_PAGES.map(([p, el]) => <Route key={`${l}${p}`} path={`/${l}${p === '/' ? '' : p}`} element={el()} />),
              )}
              {/* cyberhx.com/<event>?registrationform — any other single-segment URL that is not an event is a 404 */}
              <Route path="/:eventSlug" element={<EventSlugRoute />} />
              <Route path="/beyond-the-earth/grand-finale" element={<GrandFinalePage />} />
              <Route path="/:eventSlug/leaderboard" element={<EventLeaderboardPage />} />
              <Route path="/:eventSlug/verify" element={<PassVerifyPage />} />
              <Route path="/:eventSlug/pass" element={<PassPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
        
        {/* Hiring Components */}
        <HiringBanner />
        {isHiringPopupOpen && (
          <Suspense fallback={null}>
            <HiringPopup isOpen={isHiringPopupOpen} onClose={closeHiringPopup} />
          </Suspense>
        )}
      </div>
    </>
  );
}

function App() {
  return (
    <Router>
      <AppShell />
    </Router>
  );
}

export default App;