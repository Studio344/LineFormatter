# Change Log

All notable changes to the "lineformatter" extension will be documented in this file.

Check [Keep a Changelog](http://keepachangelog.com/) for recommendations on how to structure this file.

## [0.1.3]

- Published again as `himiyosh.lineformatter`, so existing installs get every update. The publisher display name is now Studio344, and the short-lived `Studio344.line-formatter` listing was removed.

## [0.1.2]

- Replaced the retired Marketplace version and install badges in the README with static badges.

## [0.1.1]

- Refreshed the Marketplace listing: new icon in the Studio344 style, banner, before and after image, richer description, keywords and categories.
- Rewrote the README in English and Japanese (README.ja.md).
- Made the package smaller by replacing the 1 MB icon and leaving README images and tests out of the VSIX.

## [0.1.0]

- Now published by Studio344 (`Studio344.line-formatter`). The earlier `himiyosh.lineformatter` is no longer updated.
- Added `LineFormatter: Copy for Rich Text Paste (keep blank lines)`, which copies the selection or document so that blank lines survive pasting into rich text editors such as Dynamics 365, on both Windows and Mac. Also available from the editor context menu.
- Added `LineFormatter: Fill Blank Lines for Rich Text Paste`, which puts an invisible filler on blank lines in place.
- Added the `lineformatter.richTextPaste.mode` and `lineformatter.richTextPaste.filler` settings.
- Fixed `Convert Single Newlines to Double` adding a stray newline to blank lines in CRLF documents.
- Moved the text transformations into `src/formatter.ts` and added unit tests (`npm run test:unit`).

## [0.0.2]

- Initial release
- Added command to convert semicolons to newlines
