# buki-checker（ブキチェッカー）

スプラトゥーン3 サーモンランのランダム編成で支給されたブキを記録するモバイル向けWebアプリ。

## アプリの概要

サーモンランでは「ランダム」編成時にどのブキが支給されたかを記録し、全ブキコンプリートを目指すスクラッチカード風のトラッカー。

### 主な機能

- **ブキチェックリスト** - 全71種のブキをカテゴリ別に表示し、タップでチェック/解除
- **スクラッチカード** - 9x9グリッドでブキのコンプリート状況をビジュアル表示
- **進捗シェア** - チェック状態をBase64URLエンコードしてURLで共有
- **名前設定** - シェア時に表示するプレイヤー名を設定

### 画面構成

| パス | 内容 |
|------|------|
| `/` | ブキ一覧（カテゴリ別チェックリスト） |
| `/scratch` | 自分のスクラッチカード表示 |
| `/share?p=...&name=...` | 共有用スクラッチカード表示 |
| `/settings` | 名前設定・全チェッククリア |

## 技術スタック

- **フレームワーク**: Next.js (App Router)
- **言語**: TypeScript
- **UI**: React, Tailwind CSS
- **状態管理**: Zustand（persist middleware でlocalStorage永続化）
- **バリデーション**: Zod
- **テスト**: Vitest, Testing Library
- **デプロイ**: Vercel
- **パッケージ管理**: pnpm

## プロジェクト構造

```
app/                          # Next.js App Router（ページ）
src/
├── components/               # UIコンポーネント
│   ├── WeaponList.tsx        #   カテゴリ別ブキ一覧
│   ├── WeaponItem.tsx        #   個別ブキアイテム（チェックボタン）
│   ├── ScratchGrid.tsx       #   9x9スクラッチカードグリッド
│   ├── ProgressBar.tsx       #   進捗バー
│   └── BottomNav.tsx         #   ボトムナビゲーション
├── data/weapons/             # ブキマスターデータ（カテゴリ別ファイル）
├── stores/                   # Zustand ストア
│   ├── weaponCheckStore.ts   #   ブキチェック状態（Base64URLエンコード対応）
│   └── settingsStore.ts      #   ユーザー設定（名前など）
├── schemas/                  # Zod バリデーションスキーマ
├── types/                    # TypeScript 型定義
└── utils/
    └── progressEncoder.ts    # 進捗状態のURL用エンコード/デコード
```

## ブキデータの設計

各ブキには `index`（数値ID）が割り当てられており、localStorage保存やURLエンコードに使用される。**indexは一度割り当てたら変更不可**（ユーザーデータの整合性を保つため）。

### カテゴリ一覧
シューター、ローラー、チャージャー、スロッシャー、スピナー、マニューバー、シェルター、ブラスター、フデ、ストリンガー、ワイパー、クマサン印

## 開発

```bash
pnpm install    # 依存パッケージのインストール
pnpm dev        # 開発サーバー起動（http://localhost:3000）
pnpm build      # 本番ビルド
pnpm test       # テスト実行
pnpm lint       # Lint実行
```

### 前提条件
- Node.js 23.3.0（anyenv + nodenv で管理）
- pnpm
