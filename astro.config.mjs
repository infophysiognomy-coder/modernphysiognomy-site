// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// サイトの本番URL。構造化データやsitemapの絶対URL生成に使われます。
export default defineConfig({
  site: 'https://modernphysiognomy.com',
  integrations: [sitemap()],
});
