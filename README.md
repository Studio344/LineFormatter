# LineFormatter README
🚀 A simple VS Code extension to normalize newline characters in your text, and to copy text so that blank lines survive pasting into rich text editors such as Dynamics 365.

> 📦 From version 0.1.0, LineFormatter is published by **Studio344** (`Studio344.line-formatter`). If you installed the earlier `himiyosh.lineformatter`, please uninstall it and install this one.
>
> 0.1.0 から公開元が **Studio344** (`Studio344.line-formatter`) になりました。旧版 `himiyosh.lineformatter` をお使いの方は、アンインストールしてこちらをインストールしてください。

---

## Features

- 📋 Copy text for a rich text editor so that its blank lines are not dropped (Windows and Mac)
- ⬜ Put an invisible filler on blank lines in place
- 🔁 Collapse two or more consecutive newlines into a single newline
- 🔁 Convert single newlines (`\n`) into double (`\n\n`)
- 🔁 Replace semicolons (`;`) with newlines (`\n`)
- 💡 Works on selected text or the entire document

---

## Why blank lines disappear in rich text editors

Rich text editors such as the Dynamics 365 email editor turn each pasted line into an HTML paragraph. A blank line becomes an empty paragraph, which the editor removes or shows with no height, so the blank line disappears. Adding more newlines only adds more empty paragraphs.

LineFormatter fixes this by putting an invisible character (a full-width space by default) on each blank line. The paragraph is no longer empty, so the editor keeps it.

---

## Usage

### Copy for a rich text editor (recommended)

1. Select the text, or select nothing to use the whole document
2. Right-click and choose `LineFormatter: Copy for Rich Text Paste (keep blank lines)`, or run it from the Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`)
3. Paste into the rich text editor

The document itself is not changed. Only plain text is copied, so the colours and fonts of VS Code do not follow into the email.

To run it with a shortcut, assign a key to `extension.copyForRichTextPaste` in Keyboard Shortcuts.

### Other commands

1. Open the Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`)
2. Run one of the commands below

📝 The commands transform the selected text. If no text is selected, the entire document is transformed.

---

## Commands

| Command | Description |
|--------|-------------|
| `LineFormatter: Copy for Rich Text Paste (keep blank lines)` | Copies the text prepared for a rich text editor, without changing the document |
| `LineFormatter: Fill Blank Lines for Rich Text Paste` | Puts the filler on blank lines in the document |
| `LineFormatter: Convert Double Newlines to Single` | Collapses sequences of two or more newlines into a single newline |
| `LineFormatter: Convert Single Newlines to Double` | Inserts an extra newline, avoiding duplication |
| `LineFormatter: Convert Semicolons to Newlines` | Replaces all `;` with a newline |

---

## Extension Settings

| Setting | Default | Description |
|--------|---------|-------------|
| `lineformatter.richTextPaste.mode` | `doubleAndFill` | `doubleAndFill` makes every line its own paragraph and fills blank lines. It works whether the editor splits paragraphs on single or double newlines. `fillOnly` only fills blank lines. |
| `lineformatter.richTextPaste.filler` | `fullWidthSpace` | The invisible character put on blank lines. `fullWidthSpace` (U+3000) or `nbsp` (U+00A0). |

---

## License

MIT

---

## 日本語の説明

### 🔧 機能

- リッチ テキスト エディター (Dynamics 365 など) に貼り付けても空行が消えないようにコピー (Windows / Mac 両対応)
- 空行に見えない文字を入れる (ドキュメントを直接変更)
- 2つ以上連続する改行(`\n\n` など)を1つの `\n` にまとめます
- `\n` を `\n\n` に置換（連続改行は維持）
- `;` を `\n` に置換
- テキスト選択時は選択範囲だけ、選択なしならドキュメント全体が対象

### 🤔 空行が消える理由

Dynamics 365 のメール エディターなどのリッチ テキスト エディターは、貼り付けたテキストを 1 行ずつ HTML の段落に変換します。空行は中身のない段落になり、削除されるか高さ 0 で表示されるため、空行を何個重ねても消えてしまいます。

LineFormatter は空行に見えない文字 (既定は全角スペース) を入れて、段落を「空ではない」状態にすることで空行を残します。

### 🧭 使い方

#### リッチ テキスト用にコピー (おすすめ)

1. コピーしたい範囲を選択 (選択なしならドキュメント全体)
2. 右クリックして「`LineFormatter: Copy for Rich Text Paste (keep blank lines)`」を選択 (コマンド パレット `Ctrl+Shift+P` / `Cmd+Shift+P` からも実行できます)
3. Dynamics 365 などに貼り付け

元のドキュメントは変更されません。プレーン テキストだけをコピーするので、VS Code の文字色やフォントがメールに入り込むこともありません。

ショートカットで実行したい場合は、キーボード ショートカットで `extension.copyForRichTextPaste` にキーを割り当ててください。

#### その他のコマンド

1. コマンドパレット（`Ctrl+Shift+P` / `Cmd+Shift+P`）を開く
2. 「`LineFormatter: Fill Blank Lines for Rich Text Paste`」「`LineFormatter: Convert Double Newlines to Single`」「`LineFormatter: Convert Single Newlines to Double`」「`LineFormatter: Convert Semicolons to Newlines`」のいずれかを実行
3. 結果を確認！

### ⚙️ 設定

- `lineformatter.richTextPaste.mode`: 既定は `doubleAndFill` (各行を段落に分け、空行に見えない文字を入れる。Windows / Mac どちらの環境でも動く想定)。`fillOnly` は空行に文字を入れるだけです。
- `lineformatter.richTextPaste.filler`: 空行に入れる文字。既定は `fullWidthSpace` (全角スペース)、`nbsp` (ノーブレーク スペース) も選べます。

---

💬 ご意見・改善要望は GitHub にてお待ちしております。
