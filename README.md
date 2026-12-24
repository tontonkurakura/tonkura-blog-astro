# tonkura-blog-astro

神経内科・神経画像のノート、臨床計算ツール、3D 脳アトラスビューア、写真ギャラリーを配信する静的サイトです（旧 Next.js 版 `tonkura-blog` からの Astro 移行版）。

- **プレビュー / デプロイ先**: <https://tonkura-blog-astro.vercel.app>（`main` への push で自動デプロイ）
- **執筆規約・運用ルール**: [CLAUDE.md](CLAUDE.md)
- **設計判断と切替記録**: [DECISIONS.md](DECISIONS.md)

## コンテンツ構成

| セクション | 配置場所 | 内容 |
|---|---|---|
| Notes（統合入口 `/notes`） | `src/content/{blog,wiki,neurology,imaging}/` | ブログ記事・高次脳機能 wiki・神経学ノート・MRI/fMRI 記事 |
| Database (`/database`) | `src/content/database/` | 神経学・高次脳機能の症候・解剖データベース |
| Atlas (`/anatomical-atlas`) | `public/brain-viewer/` | 3D 脳アトラスビューア（`brain-atlas-viewer` から同期） |
| Tools (`/tools`) | `src/pages/tools/` | 臨床計算ツール |
| Gallery (`/gallery`) | `src/data/photos.yaml` | 写真ギャラリー |

## よく使うコマンド

```bash
# 依存関係のインストール
npm ci

# ローカル開発サーバー（http://localhost:4321）
npm run dev

# 型チェック（astro check）
npm run check

# 本番ビルド（draft: true は除外）
npm run build

# CI ビルド（下書き含めて全ルート・スキーマを検証）
npm run build:ci

# 記事の文章チェック（textlint）
npm run lint:text
```

## 注意事項

- `public/brain-viewer/` は `brain-atlas-viewer` からの配布物です。直接編集せず、同期スクリプトまたは一式コピーで更新します。
- 公開しない検証用ページは `src/pages/_archive/` に置いています（先頭 `_` により Astro のルーティング対象外）。
