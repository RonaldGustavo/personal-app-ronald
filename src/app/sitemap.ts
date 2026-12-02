import type { MetadataRoute } from 'next';

const siteUrl = 'https://www.ronaldgustavo.my.id';
const lastContentUpdate = new Date('2026-12-02');

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: lastContentUpdate,
      changeFrequency: 'monthly',
      priority: 1.0,
    },
    {
      url: `${siteUrl}/privacy-policy`,
      lastModified: lastContentUpdate,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];
}
