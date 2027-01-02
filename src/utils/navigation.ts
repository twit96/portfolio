import type { CollectionEntry } from 'astro:content';
import { getPostCategoryId } from './categories';
import { getPostTypeFilters } from './posts';
import { getPostTags } from './tags';

export interface BreadcrumbLink {
  text: string;
  href: string;
}

interface ScopeHrefOptions {
  categoryId?: string;
  sectionPath: string;
  tag?: string;
  postTypeSlug?: string;
  posts: CollectionEntry<'posts'>[];
}

export function getCategoryHref({
  categoryId,
  sectionPath,
  tag,
  postTypeSlug,
  posts,
}: ScopeHrefOptions): string {
  const basePath = categoryId ? `/${categoryId}/` : '/';

  const scopedPosts = categoryId
    ? posts.filter(post => getPostCategoryId(post.id) === categoryId)
    : posts;

  if (
    sectionPath === 'tags/' &&
    tag &&
    scopedPosts.some(post => getPostTags(post).includes(tag))
  ) {
    return `${basePath}tags/${tag}/`;
  }

  if (
    sectionPath === 'posts/' &&
    postTypeSlug &&
    getPostTypeFilters(scopedPosts).some(filter =>
      filter.slug === postTypeSlug
    )
  ) {
    return `${basePath}posts/${postTypeSlug}/`;
  }

  return `${basePath}${sectionPath}`;
}

export function getActiveSectionPath(
  pathname: string,
  categoryId?: string,
  isPost = false,
): string | undefined {
  const basePath = categoryId ? `/${categoryId}/` : '/';

  if (pathname === basePath) {
    return '';
  } else if (pathname.startsWith(`${basePath}tags/`)) {
    return 'tags/';
  } else if (
    pathname.startsWith(`${basePath}posts/`) ||
    (categoryId && isPost)
  ) {
    return 'posts/';
  }

  return undefined;
}
