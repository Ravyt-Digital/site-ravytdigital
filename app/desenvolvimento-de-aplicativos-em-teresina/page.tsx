import Landing from '@/components/Landing';
import { pages } from '@/lib/landing';
import { pageMetadata } from '@/lib/seo';

const page = pages.apps;
export const metadata = pageMetadata('/' + page.slug, page.title + ' | Ravyt Digital', page.description);
export default function Page() {
  return <Landing kind="apps" />;
}
