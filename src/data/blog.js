import { countWords, readingMinutes } from '@/lib/article';
import stopBuffering from './posts/stop-iptv-buffering';
import pickPlan from './posts/pick-the-right-iptv-plan';

/**
 * Blog articles (exactly two). Each lives in ./posts/<slug>.js, written in the light
 * Markdown-style format parsed by lib/article.js. If a slug changes, add a 301 in ./blog-redirects.mjs.
 */
export const posts = [pickPlan, stopBuffering].map((p) => ({
  ...p,
  wordCount: countWords(p.body),
  readMinutes: readingMinutes(p.body),
}));

export const getPost = (slug) => posts.find((p) => p.slug === slug);
