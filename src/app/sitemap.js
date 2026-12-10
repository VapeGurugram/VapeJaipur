import { products } from '../data/products';
import { locations } from '../data/locations';
import { landings } from '../data/landings';
import { posts } from '../data/blog';
import { SITE, SEO_INDEXABLE, categoryHref } from '../data/site';

export default function sitemap() {
  const baseUrl = SITE.url;
  // Publish only absolute URLs that are approved for search.
  if (!baseUrl || !SEO_INDEXABLE) return [];
  const now = new Date();

  const routes = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${baseUrl}/shop`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/vape-shop`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/blog`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/flavours`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/faq`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/shipping-policy`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/refund-policy`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/terms-conditions`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/privacy-policy`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
  ];

  const blogRoutes = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.date ? new Date(post.date) : now,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  // Gurugram area landing pages
  const locationRoutes = locations.map((l) => ({
    url: `${baseUrl}/vape-shop/${l.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  // Keyword landing pages (vape shop gurgaon, online vape delivery, faridabad, noida, delhi ncr...)
  const landingRoutes = landings.map((l) => ({
    url: `${baseUrl}/${l.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  // Category pages (/shop?category=...) have their own canonical URL, so list them.
  const categoryRoutes = [...new Set(products.map((p) => p.category))].map((c) => ({
    url: `${baseUrl}${categoryHref(c)}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const productRoutes = products.map((product) => ({
    url: `${baseUrl}/product/${product.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  return [...routes, ...categoryRoutes, ...landingRoutes, ...locationRoutes, ...productRoutes, ...blogRoutes];
}
