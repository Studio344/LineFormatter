<div align="center">

<img src="docs/media/lineformatter-banner.png" alt="LineFormatter: リッチ テキスト エディターに貼り付けても空行が消えない" width="920">

**メールやリッチ テキスト エディターに貼り付けても、空行が 1 つも消えません。**

[![Visual Studio Marketplace](https://img.shields.io/visual-studio-marketplace/v/Studio344.line-formatter?label=Marketplace&color=2F7DF6&labelColor=16388C)](https://marketplace.visualstudio.com/items?itemName=Studio344.line-formatter)
[![Installs](https://img.shields.io/visual-studio-marketplace/i/Studio344.line-formatter?color=2F7DF6&labelColor=16388C)](https://marketplace.visualstudio.com/items?itemName=Studio344.line-formatter)
[![License: MIT](https://img.shields.io/badge/license-MIT-9AF0DC?labelColor=16388C)](LICENSE.md)

[English](README.md) · **日本語**

</div>

**今すぐ試す:** [Visual Studio Marketplace からインストール](https://marketplace.visualstudio.com/items?itemName=Studio344.line-formatter) · VS Code のクイック オープン (`Ctrl+P` / `Cmd+P`) で `ext install Studio344.line-formatter` を実行してもインストールできます

## 使用例

<img src="docs/media/before-after.png" alt="左右の比較。普通に貼り付けると空行がすべて消え、Copy for Rich Text Paste を使うと 4 つの空行がすべて残る" width="920">

- **空行をすべて残します。** Dynamics 365 のメール エディターなどのリッチ テキスト エディターは、貼り付けたときに空行を消してしまいます。LineFormatter は空行に見えない全角スペースを入れて、空行を残します。
- **Windows でも Mac でも同じコピーで使えます。** 既定のモードでは 1 行ずつ段落に分けるので、エディターが改行 1 つと 2 つのどちらで段落を分ける場合でも、正しく貼り付けられます。
- **元のファイルはそのまま。** コピー コマンドはクリップボードに送る内容だけを変えます。プレーン テキストだけをコピーするので、VS Code の文字色やフォントがメールに入り込むこともありません。
- **改行の整理もすばやく。** 連続した空行をまとめる、改行を 2 つにする、`;` を改行に置き換える、といった操作を選択範囲かファイル全体にかけられます。

## はじめかた

1. [Marketplace](https://marketplace.visualstudio.com/items?itemName=Studio344.line-formatter) から LineFormatter をインストールします。
2. 送りたいテキストを選択します。何も選択しなければファイル全体が対象です。
3. 右クリックして「**LineFormatter: Copy for Rich Text Paste (keep blank lines)**」を選び、メールやエディターに貼り付けます。

キーボードで実行したい場合は、キーボード ショートカットで `extension.copyForRichTextPaste` にキーを割り当ててください。

## コマンド

| コマンド | 内容 |
| --- | --- |
| **Copy for Rich Text Paste (keep blank lines)** | 選択範囲 (またはファイル全体) を、リッチ テキスト エディター向けに整えてコピーします。ファイルは変更しません。右クリック メニューからも使えます。 |
| **Fill Blank Lines for Rich Text Paste** | ファイル内の空行に、見えない文字を直接入れます。 |
| **Convert Double Newlines to Single** | 2 つ以上続く改行を 1 つにまとめます。 |
| **Convert Single Newlines to Double** | 単独の改行を 2 つにします。もともと続いている改行はそのままです。 |
| **Convert Semicolons to Newlines** | `;` をすべて改行に置き換えます。 |

コマンド パレット (`Ctrl+Shift+P` / `Cmd+Shift+P`) では、どのコマンドも `LineFormatter:` で始まります。

## 設定

| 設定 | 既定値 | 説明 |
| --- | --- | --- |
| `lineformatter.richTextPaste.mode` | `doubleAndFill` | `doubleAndFill` は 1 行ずつ段落に分け、空行に見えない文字を入れます。Windows でも Mac でも使えます。`fillOnly` は空行に文字を入れるだけです。 |
| `lineformatter.richTextPaste.filler` | `fullWidthSpace` | 空行に入れる見えない文字です。`fullWidthSpace` (全角スペース、U+3000) か `nbsp` (ノーブレーク スペース、U+00A0) を選べます。 |

<details>
<summary>しくみ</summary>

リッチ テキスト エディターは、貼り付けたテキストを 1 行ずつ HTML の段落に変換します。空行は中身のない段落になり、削除されるか高さ 0 で表示されるため、空行が消えてしまいます。改行を増やしても、空の段落が増えるだけです。

LineFormatter は空行に見えない文字を入れます。段落が空ではなくなるので、エディターは空行を残し、メールの見た目には何も増えません。

`doubleAndFill` モードでは、各行のあいだにも空行を挟みます。改行ごとに行を分けるエディターではこの空行が消え、改行 2 つで段落を分けるエディターでは 1 行ずつ段落になります。そのため、同じコピーでどちらのエディターにも対応できます。

</details>

<details>
<summary>himiyosh.lineformatter から移行する場合</summary>

LineFormatter は以前 `himiyosh.lineformatter` として公開していました。0.1.0 からは Studio344 が `Studio344.line-formatter` として公開しています。以前の拡張機能をアンインストールして、こちらをインストールしてください。設定名は同じなので、設定はそのまま引き継がれます。

</details>

## プライバシーとサポート

LineFormatter はすべて VS Code の中で動きます。選択したテキストを読み取って、エディターかクリップボードに書き込むだけで、テキストをどこにも送信しません。

不具合やご要望は、[GitHub の Issue](https://github.com/Studio344/LineFormatter/issues) までお寄せください。

## プロジェクト リンク

[変更履歴](CHANGELOG.md) · [MIT ライセンス](LICENSE.md)

開発するときは、チェックアウトしたフォルダーで `npm ci` を実行してから、`npm run lint` と `npm run test:unit` を実行してください。

LineFormatter は無料で使えます。[GitHub Sponsors](https://github.com/sponsors/himiyosh) · [Gumroad Coffee](https://himiyosh.gumroad.com/coffee)
