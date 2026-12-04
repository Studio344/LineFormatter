# Change Log

All notable changes to the "lineformatter" extension will be documented in this file.

Check [Keep a Changelog](http://keepachangelog.com/) for recommendations on how to structure this file.

## [0.1.0]

- Now published by Studio344 (`Studio344.lineformatter`). The earlier `himiyosh.lineformatter` is no longer updated.
- Added `LineFormatter: Copy for Rich Text Paste (keep blank lines)`, which copies the selection or document so that blank lines survive pasting into rich text editors such as Dynamics 365 (DfM), on both Windows and Mac. Also available from the editor context menu.
- Added `LineFormatter: Fill Blank Lines for Rich Text Paste`, which puts an invisible filler on blank lines in place.
- Added the `lineformatter.richTextPaste.mode` and `lineformatter.richTextPaste.filler` settings.
- Fixed `Convert Single Newlines to Double` adding a stray newline to blank lines in CRLF documents.
- Moved the text transformations into `src/formatter.ts` and added unit tests (`npm run test:unit`).

## [0.0.2]

- Initial release
- Added command to convert semicolons to newlines
