import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';
import { SITE } from '@/lib/site';

export const GET: APIRoute = async () => {
  const posts = await getCollection('blog');
  return rss({
    title: SITE.title,
    description: SITE.description,
    site: SITE.url,
    items: posts
      .filter((post) => !post.data.draft)
      .map((post) => {
        const locale = post.id.split('/')[0];
        const slug = post.id.split('/').slice(1).join('/');
        const prefix = locale === 'en' ? '/en' : '';
        return {
          title: post.data.title,
          pubDate: post.data.pubDate,
          description: post.data.description,
          link: `${prefix}/blog/${slug}/`,
        };
      })
      .sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf()),
  });
};
