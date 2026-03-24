import { MetadataRoute } from 'next';

const siteUrl = process.env.BASE_URL || 'https://getlaunchkit.vercel.app';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { route: '', priority: 1 as const, changeFrequency: 'weekly' as const },
    { route: '/pricing', priority: 0.8 as const, changeFrequency: 'monthly' as const },
    { route: '/privacy', priority: 0.5 as const, changeFrequency: 'monthly' as const },
    { route: '/terms', priority: 0.5 as const, changeFrequency: 'monthly' as const },
  ];

  return routes.map(({ route, priority, changeFrequency }) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  }));
}
