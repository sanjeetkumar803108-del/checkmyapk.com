import { APK_BLOG_POSTS, type BlogCategory, type BlogPost } from './blogPostsApk';
import { WEB_BLOG_POSTS } from './blogPostsWeb';
import { GUIDE_BLOG_POSTS } from './blogPostsGuides';
import { BOLA_BLOG_POSTS } from './blogPostsBatchBola';
import { DONGGU_BLOG_POSTS } from './blogPostsDonggu';
import { SUPPORT_BLOG_POSTS } from './blogPostsBatchSupport';
import { HELPYOU99_BLOG_POSTS } from './blogPostsBatch99';
import { MEDICALEDITZ_BLOG_POSTS } from './blogPostsBatchMedical';
import { FINAL8_BLOG_POSTS } from './blogPostsBatchFinal8';
import { BOLA200_BLOG_POSTS } from './blogPosts200Bola';
import { MEDICAL200_BLOG_POSTS } from './blogPosts200Medical';
import { HELPYOU99_200_BLOG_POSTS } from './blogPosts200HelpYou99';
import { DONGU_WEB_40 } from './blogPostsDonggu40';
import { BOLA45_BLOG_POSTS } from './blogPosts45Bola';
import { MEDICAL45_BLOG_POSTS } from './blogPosts45Medical';
import { HELPYOU99_45_BLOG_POSTS } from './blogPosts45HelpYou99';
import { REPLACEMENTS45_BLOG_POSTS } from './blogPosts45Replacements';
import { DONGU_45_EXTRA } from './blogPosts45Donggu';
import { SUPPORT45_BLOG_POSTS } from './blogPostsSupport45';
import { SUPPORT_REPLACEMENTS_BLOG_POSTS } from './blogPostsSupportReplacements';

export type { BlogCategory, BlogPost };

export const BLOG_CATEGORIES: Array<'All' | BlogCategory> = [
  'All',
  'Android APK',
  'Web & API',
  'Cloud & BaaS',
  'Play Store Compliance',
];

export const BLOG_POSTS: BlogPost[] = [...APK_BLOG_POSTS, ...WEB_BLOG_POSTS, ...GUIDE_BLOG_POSTS, ...BOLA_BLOG_POSTS, ...DONGGU_BLOG_POSTS, ...SUPPORT_BLOG_POSTS, ...HELPYOU99_BLOG_POSTS, ...MEDICALEDITZ_BLOG_POSTS, ...FINAL8_BLOG_POSTS, ...BOLA200_BLOG_POSTS, ...MEDICAL200_BLOG_POSTS, ...HELPYOU99_200_BLOG_POSTS, ...DONGU_WEB_40, ...BOLA45_BLOG_POSTS, ...MEDICAL45_BLOG_POSTS, ...HELPYOU99_45_BLOG_POSTS, ...REPLACEMENTS45_BLOG_POSTS, ...DONGU_45_EXTRA, ...SUPPORT45_BLOG_POSTS, ...SUPPORT_REPLACEMENTS_BLOG_POSTS].sort(
  (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
);

export function getBlogPostBySlug(slug?: string | null): BlogPost | null {
  if (!slug) return null;
  const clean = slug.trim().toLowerCase().replace(/^\/+|\/+$/g, '');
  return BLOG_POSTS.find((p) => p.slug === clean) || null;
}
