import { getCollection, type CollectionEntry } from 'astro:content';
import { validatePostCategories } from './categories';

export async function getPublishedPosts() {
  const allPosts = await getCollection('posts');
  const categories = await getCollection('categories');

  validatePostCategories(allPosts, categories);

  return allPosts
    .filter(post => !post.data.hidden)
    .sort((a, b) =>
      Date.parse(b.data.dateUpdated || b.data.datePublished) -
      Date.parse(a.data.dateUpdated || a.data.datePublished)
    );
}

export const POST_TYPE_FILTERS = [
  { type: 'project', slug: 'projects', label: 'Projects' },
  { type: 'article', slug: 'articles', label: 'Articles' },
] as const;

export type PostTypeFilter = typeof POST_TYPE_FILTERS[number];

export function getPostTypeFilters(
  posts: CollectionEntry<'posts'>[],
): PostTypeFilter[] {
  const filters = POST_TYPE_FILTERS.filter(filter =>
    posts.some(post => post.data.type === filter.type)
  );

  return filters.length > 1 ? filters : [];
}
