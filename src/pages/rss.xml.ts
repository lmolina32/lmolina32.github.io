import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts } from '../data/writing';

export async function GET(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: 'Leonardo Molina',
    description: 'Posts by Leonardo Molina',
    site: context.site!,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.description,
      link: `/writing/${post.id}/`,
    })),
  });
}
