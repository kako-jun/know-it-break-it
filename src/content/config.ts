import { defineCollection, z } from 'astro:content';

export const articles = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    domain: z.enum(['art', 'music', 'manzai', 'manga', 'movie']),
    difficulty: z.enum(['beginner', 'intermediate', 'advanced']),
    tags: z.array(z.string()),
    lang: z.enum(['ja', 'en']).default('ja'),
    publishedAt: z.date(),
    updatedAt: z.date().optional(),
    description: z.string(),
    /**
     * 評価軸（型）のキー配列。`src/lib/criteria.ts` の domain ごとの key と紐付く。
     * 記事がどの「型」を扱っているかを構造化する。
     */
    criteria: z.array(z.string()).default([]),
    /**
     * クイズの有無フラグ。実装本体は別 Issue。schema は先に確保しておく。
     */
    quiz: z
      .object({
        enabled: z.boolean().default(false),
      })
      .optional(),
  }),
});

const templates = defineCollection({
  type: 'content',
  schema: z.object({}).passthrough(),
});

export const collections = { articles, templates };
