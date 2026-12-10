# portfolio

クォン セヨン（Kwon Seyoung / 권세영）のポートフォリオサイト — https://seyoung.hgu.app

- 日本語（既定）と韓国語
- 自作PaaS [DevOps Hub](https://github.com/seyounnngg/devops-hub) で、自宅のミニPCにデプロイ
- フッターの「サーバー状態」（全ページ）は、ホストが書き出す最小限のJSONだけを表示（[設計](docs/status-design.md)）

## 構成

| パス | 内容 |
|---|---|
| `app/[lang]/` | ページ（トップ・プロジェクト・ブログ・自己紹介）。`/` は `/ja` へリダイレクト |
| `app/api/status/` | サーバー状態API（ファイルを読んで決まった項目だけ返す） |
| `lib/` | 文言（`i18n.ts`）、プロジェクト・自己紹介のデータ、ブログ・状態の読み込み |
| `content/blog/*.md` | ブログ記事（front matter: `title`, `date`, `lang`, `summary`） |
| `tests/` | Vitest |

依存は Next.js・React・marked と、フォント（Geist / Geist Mono・Pretendard・Pretendard JP。サイト自身から配信し、外部へのリクエストなし）のみ。CSSは素のCSS、解析ツールなし。ダーク表示が既定で、ライトに切り替えられる（localStorage に保存）。

## 開発

```bash
npm install
npm run dev          # http://localhost:3000
npm test             # 単体テスト
npm run typecheck
npm run build && npm start
```

フッターの状態表示を手元で試すときは `STATUS_FILE=./data/public-status.json npm run dev`（形式は設計ドキュメント参照）。

## デプロイ

DevOps Hub の Next.js テンプレート（`npm ci` → `npm run build` → `npm start`、ポート3000）。Hub ではボリュームパス `/app/data` を指定する。
