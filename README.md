<div align="center">

<img src="docs/media/lineformatter-banner.png" alt="LineFormatter: keep blank lines when you paste into rich text editors" width="920">

**Paste into email and rich text editors without losing a single blank line.**

[![Visual Studio Marketplace](https://img.shields.io/visual-studio-marketplace/v/Studio344.line-formatter?label=Marketplace&color=2F7DF6&labelColor=16388C)](https://marketplace.visualstudio.com/items?itemName=Studio344.line-formatter)
[![Installs](https://img.shields.io/visual-studio-marketplace/i/Studio344.line-formatter?color=2F7DF6&labelColor=16388C)](https://marketplace.visualstudio.com/items?itemName=Studio344.line-formatter)
[![License: MIT](https://img.shields.io/badge/license-MIT-9AF0DC?labelColor=16388C)](LICENSE.md)

**English** · [日本語](README.ja.md)

</div>

**Try it now:** [Install from the Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=Studio344.line-formatter) · or run `ext install Studio344.line-formatter` in the VS Code Quick Open (`Ctrl+P` / `Cmd+P`)

## See it in action

<img src="docs/media/before-after.png" alt="Side-by-side comparison. With a plain paste, the rich text editor drops every blank line. With Copy for Rich Text Paste, all four blank lines are kept." width="920">

- **Keep every blank line.** Rich text editors, such as the Dynamics 365 email editor, drop empty lines when you paste. LineFormatter puts an invisible full-width space on each blank line so the editor keeps it.
- **One copy works on Windows and Mac.** The default mode also gives every line its own paragraph, so the same text pastes correctly whether the editor splits paragraphs on single or double newlines.
- **Leave your file as it is.** The copy command changes only what goes to the clipboard, and copies plain text only, so editor colors and fonts never end up in your email.
- **Clean up newlines fast.** Collapse runs of blank lines, double single newlines, or turn semicolons into line breaks on the selection or the whole file.

## Quick start

1. Install LineFormatter from the [Marketplace](https://marketplace.visualstudio.com/items?itemName=Studio344.line-formatter).
2. Select the text you want to send. Select nothing to use the whole file.
3. Right-click and choose **LineFormatter: Copy for Rich Text Paste (keep blank lines)**, then paste into your email or editor.

To run it from the keyboard, open **Keyboard Shortcuts** and assign a key to `extension.copyForRichTextPaste`.

## Commands

| Command | What it does |
| --- | --- |
| **Copy for Rich Text Paste (keep blank lines)** | Copies the selection or the whole file, ready for a rich text editor. The file is not changed. Also in the editor context menu. |
| **Fill Blank Lines for Rich Text Paste** | Puts the invisible filler on every blank line in the file itself. |
| **Convert Double Newlines to Single** | Collapses two or more newlines in a row into one. |
| **Convert Single Newlines to Double** | Adds an empty line after every single newline and leaves existing runs alone. |
| **Convert Semicolons to Newlines** | Replaces every `;` with a line break. |

All commands start with `LineFormatter:` in the Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`).

## Settings

| Setting | Default | Description |
| --- | --- | --- |
| `lineformatter.richTextPaste.mode` | `doubleAndFill` | `doubleAndFill` gives every line its own paragraph and fills blank lines, which works on both Windows and Mac. `fillOnly` only fills blank lines. |
| `lineformatter.richTextPaste.filler` | `fullWidthSpace` | The invisible character put on blank lines. `fullWidthSpace` (U+3000) or `nbsp` (U+00A0). |

<details>
<summary>How it works</summary>

Rich text editors turn each pasted line into an HTML paragraph. A blank line becomes an empty paragraph, which the editor removes or shows with no height, so the blank line disappears. Adding more newlines only adds more empty paragraphs.

LineFormatter puts an invisible character on every blank line. The paragraph is no longer empty, so the editor keeps it, and nothing extra shows in the message.

In `doubleAndFill` mode, the lines are also separated by an empty line. Editors that treat every newline as a line break drop those separators, and editors that only split paragraphs on a double newline still get one paragraph per line, so one copy works with both.

</details>

<details>
<summary>Moving from himiyosh.lineformatter</summary>

LineFormatter used to be published as `himiyosh.lineformatter`. From version 0.1.0 it is published by Studio344 as `Studio344.line-formatter`. Uninstall the earlier extension and install this one. The setting names are the same, so your settings carry over.

</details>

## Privacy and support

LineFormatter runs entirely inside VS Code. It reads the text you select and writes to your editor or clipboard, and it does not send your text anywhere.

Found a problem or have an idea? Open a [GitHub issue](https://github.com/Studio344/LineFormatter/issues).

## Project links

[Changelog](CHANGELOG.md) · [MIT license](LICENSE.md)

For development, run `npm ci`, then `npm run lint` and `npm run test:unit` from a checkout.

LineFormatter is free to use. [GitHub Sponsors](https://github.com/sponsors/himiyosh) · [Gumroad Coffee](https://himiyosh.gumroad.com/coffee)
