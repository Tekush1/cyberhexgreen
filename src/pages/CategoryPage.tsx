import { useParams } from 'react-router-dom';
import { CATEGORY_PAGES } from '../content/categories';
import { CTF_CATEGORIES, categoryBySlug, categoryPath } from '../data/ctfCategories';
import { ArticleView, HUB } from '../components/categories/ArticleView';
import { OrbitArt } from '../components/categories/Figures';
import NotFoundPage from './NotFoundPage';

/* /ctf-categories/<slug>: one page per Beyond the Earth challenge category (the tags on the event page link here).
   The text lives in src/content/categories/<slug>.ts; the layout (shared with /what-is-a-ctf) in
   src/components/categories/ArticleView.tsx. */

/** Route element for /ctf-categories/:slug. */
export default function CategoryPage() {
  const { slug = '' } = useParams();
  const page = CATEGORY_PAGES[slug];
  const cat = categoryBySlug(slug);
  if (!page || !cat) return <NotFoundPage />;
  return (
    <ArticleView
      p={page}
      path={categoryPath(page.slug)}
      crumbs={[{ label: 'Home', to: '/', ld: 'CyberHx' }, { label: 'CTF categories', to: HUB, ld: 'CTF challenge categories' }, { label: cat.name }]}
      eyebrow={{ Icon: cat.Icon, text: <>CTF category · {cat.name}</> }}
      art={<OrbitArt Icon={cat.Icon} />}
      about={cat.name}
      event={{ eyebrow: <>{cat.name} in Beyond the Earth 2027</>, title: 'Use these skills in Beyond the Earth', toc: `${cat.name} in Beyond the Earth` }}
      more={{ title: 'Other categories in Beyond the Earth', cats: CTF_CATEGORIES.filter((c) => c.slug !== cat.slug) }}
    />
  );
}
