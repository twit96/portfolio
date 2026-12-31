import type { CollectionEntry } from 'astro:content';

export function getPostTags(post: CollectionEntry<'posts'>): string[] {
  return [...new Set(
    (post.data.tags ?? [])
      .map(tag => tag.trim())
      .filter(Boolean)
  )];
}

export function getTagCounts(posts: CollectionEntry<'posts'>[]) {
  const counts = new Map<string, number>();

  for (const post of posts) {
    for (const tag of getPostTags(post)) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }

  return counts;
}
