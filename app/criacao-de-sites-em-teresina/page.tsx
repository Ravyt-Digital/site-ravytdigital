import Landing from '@/components/Landing';
import { pages } from '@/lib/landing';
import { landingDetails } from '@/lib/landing-details';
import { pageMetadata } from '@/lib/seo';

const page = pages.teresina;
export const metadata = pageMetadata(
  '/' + page.slug,
  landingDetails.teresina.metaTitle + ' | Ravyt Digital',
  page.description,
  'website',
  landingDetails.teresina.shareImage,
);
export default function Page() {
  return <Landing kind="teresina" />;
}
