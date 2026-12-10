import { SITE, SEO_INDEXABLE } from '../data/site';

export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    // Do not advertise a sitemap until indexable content is approved.
    ...(SITE.url && SEO_INDEXABLE ? { sitemap: `${SITE.url}/sitemap.xml` } : {}),
  };
}
