import type { MetadataRoute } from 'next';
import { routes } from '../data/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = process.env.SITE_URL ?? 'http://localhost:3000';
  return ['', ...routes].map((route) => ({ url: new URL(`/${route}`, origin).href }));
}
