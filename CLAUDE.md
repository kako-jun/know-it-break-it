# know-it-break-it

あたまのネジとはずしかた — Know It. Break It.

型を知って、武器にしろ。

## このリポジトリについて

AIが生成し人間が確認した静的コンテンツ＋正解のあるクイズで構成する教育サイト。

## 技術スタック

- Astro 5 + TypeScript + Tailwind CSS
- pnpm（パッケージマネージャ）
- Cloudflare Pages（無料枠、デプロイは別 Issue）
- i18n: ja / en（デフォルト `ja`、`prefixDefaultLocale: true`）

## 開発

```bash
pnpm install
pnpm dev          # localhost:4321（埋まっていれば 4322 等にフォールバック）
pnpm build        # astro check + astro build
pnpm test:unit    # vitest（i18n ユーティリティのユニットテスト）
pnpm format:check # prettier 整形チェック
```

## 構成メモ

- `src/lib/criteria.ts` — 評価軸（型）の正本。5 ドメイン × 3 軸 = 15 軸。トップページが動的に展開する
- `src/content/config.ts` — 記事 schema。`criteria: string[]` / `quiz.enabled` を含む
- `src/pages/404.astro` — ja / en 併記の 404 ページ
- `src/components/Footer.astro` — ファミリーサイトへのリンクを掲載
- `src/components/LanguageSwitch.astro` — 同じ slug の翻訳記事が無ければ相手言語の記事一覧へフォールバック
- 記事 frontmatter テンプレ: `src/content/templates/article.md`

## ファミリー

- osaka-kenpo（法律）— https://osaka-kenpo.llll-ll.com
- gilga（悪意・詐欺）— https://gilga.llll-ll.com
- break-and-shift（確率）— https://break-and-shift.llll-ll.com
- know-it-break-it（表現・芸術）← このリポジトリ — https://know-it-break-it.llll-ll.com
