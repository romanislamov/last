import { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://cybermoon.site';

    // Define your routes here
    const routes = [
        '',
        '/the-dark-lands',
        '/mini-monsters',
        '/block-bot',
        '/three-to-the-point',
    ];

    return routes.map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: route === '' ? 1 : 0.8,
    }));
}
