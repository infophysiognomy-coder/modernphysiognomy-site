import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// コラム記事のコレクション定義。
// ここで決めた項目が、各Markdownファイル冒頭の「frontmatter」になります。
const column = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/column' }),
  schema: z.object({
    // 記事タイトル（H1・<title>・OGPに使用）
    title: z.string(),
    // 検索結果・AIに渡す要約（120〜160字目安）。AEOで最重要項目のひとつ。
    description: z.string(),
    // 公開日
    pubDate: z.coerce.date(),
    // 更新日（任意・記事を直したとき）
    updatedDate: z.coerce.date().optional(),
    // 一覧やSNSで使うアイキャッチ画像のパス（任意）
    heroImage: z.string().optional(),
    // この記事が答える「読者の問い」。AEO向けに1記事1問を明示する。
    question: z.string().optional(),
    // タグ（任意）
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { column };
