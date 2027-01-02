import type { CollectionEntry } from 'astro:content';

export function getPostCategoryId(id: string): string {
  const [categoryId, postSlug] = id.split('/');

  if (!categoryId || !postSlug) {
    throw new Error(`Post "${id}" must belong to a category.`);
  }

  return categoryId;
}

export function validatePostCategories(
  posts: CollectionEntry<'posts'>[],
  categories: CollectionEntry<'categories'>[],
): void {
  const categoryIds = new Set(categories.map(category => category.id));

  for (const post of posts) {
    const categoryId = getPostCategoryId(post.id);

    if (!categoryIds.has(categoryId)) {
      throw new Error(
        `Post "${post.id}" belongs to undefined category "${categoryId}".`
      );
    }
  }
}
