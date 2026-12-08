import { Suspense, lazy } from 'react';
import { useSearchParams } from 'react-router-dom';
import { adminToken } from './api';

/* /blog/write: community writers get the simple editor; staff (logged in at /admin) and
   /blog/write?advanced=1 get the full markdown editor with tags, links and post settings. */
const Simple = lazy(() => import('./SimpleWritePage'));
const Advanced = lazy(() => import('./EditorPage'));

export default function WritePage() {
  const [params] = useSearchParams();
  const advanced = params.has('advanced') || !!adminToken();
  return <Suspense fallback={<div className="min-h-screen bg-ink" />}>{advanced ? <Advanced /> : <Simple />}</Suspense>;
}
