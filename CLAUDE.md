# CLAUDE.md

このファイルは、このリポジトリでコードを扱う際にClaude Code (claude.ai/code) にガイダンスを提供します。

## プロジェクト概要

React + Vite を使用したTODOアプリケーション。localStorageを使用してデータを永続化。

## 開発コマンド

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動（http://localhost:5173）
npm run dev

# 本番ビルド
npm run build

# ビルドのプレビュー
npm run preview
```

## アーキテクチャ

### 技術スタック
- **React 18** - UIライブラリ
- **Vite** - ビルドツール・開発サーバー
- **localStorage** - データの永続化

### ファイル構成
- `src/App.jsx` - メインコンポーネント。TODO管理のロジックとUIを含む
- `src/main.jsx` - エントリーポイント
- `src/App.css` - アプリケーションのスタイル
- `src/index.css` - グローバルスタイル
- `index.html` - HTMLテンプレート

### 主な機能
- TODOの追加・削除・完了切り替え
- フィルター機能（すべて/未完了/完了済み）
- localStorageによる自動保存
- 完了済みタスクの一括削除
