import Landing from '@/components/Landing';
import { pages } from '@/lib/landing';
import { landingDetails } from '@/lib/landing-details';
import { pageMetadata } from '@/lib/seo';

const page = pages.industrias;
export const metadata = pageMetadata(
  '/' + page.slug,
  page.title + ' | Ravyt Digital',
  page.description,
  'website',
  landingDetails.industrias.shareImage,
);
export default function Page() {
  return <Landing kind="industrias" />;
}
