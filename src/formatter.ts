// Pure text transformations used by the extension commands.
// No dependency on the vscode module, so they can be unit tested with plain mocha.

export type Eol = '\n' | '\r\n';

/** How text is prepared before pasting into a rich text editor such as Dynamics 365. */
export type RichTextPasteMode = 'doubleAndFill' | 'fillOnly';

/** Character placed on blank lines so the rich text editor does not drop them. */
export type FillerKind = 'fullWidthSpace' | 'nbsp';

export const FILLERS: Record<FillerKind, string> = {
  fullWidthSpace: '　',
  nbsp: ' ',
};

const NEWLINE = /\r\n|\r|\n/;

/** Returns CRLF if the text contains it, otherwise LF. */
export function detectEol(text: string): Eol {
  return text.includes('\r\n') ? '\r\n' : '\n';
}

/**
 * Splits text into lines. A trailing newline is reported separately so that
 * it is kept as a line terminator instead of being treated as a blank line.
 */
function splitLines(text: string): { lines: string[]; endsWithNewline: boolean } {
  const lines = text.split(NEWLINE);
  const endsWithNewline = lines.length > 1 && lines[lines.length - 1] === '';
  if (endsWithNewline) {
    lines.pop();
  }
  return { lines, endsWithNewline };
}

/**
 * A line counts as blank when it holds nothing but whitespace: spaces, tabs,
 * no-break spaces, full-width spaces or zero-width spaces. Lines that already
 * hold only a filler are blank too, which keeps the transformations idempotent.
 */
export function isBlankLine(line: string): boolean {
  return /^[\s​]*$/.test(line);
}

/**
 * Puts a filler character on every blank line. Rich text editors turn each
 * pasted line into a paragraph and drop or collapse empty paragraphs; a line
 * that holds a filler is not empty, so the blank line survives the paste.
 */
export function fillBlankLines(text: string, filler: string, eol: Eol = detectEol(text)): string {
  if (text === '') {
    return text;
  }
  const { lines, endsWithNewline } = splitLines(text);
  const filled = lines.map((line) => (isBlankLine(line) ? filler : line));
  return filled.join(eol) + (endsWithNewline ? eol : '');
}

/**
 * Turns every line into its own paragraph: blank lines get a filler and all
 * lines are separated by an empty line. Editors that treat a single newline as
 * a line break show the empty separators as nothing (they are collapsed), and
 * editors that only split paragraphs on a double newline still see one
 * paragraph per line, so the same text works with both behaviours.
 */
export function toParagraphs(text: string, filler: string, eol: Eol = detectEol(text)): string {
  if (text === '') {
    return text;
  }
  const { lines, endsWithNewline } = splitLines(text);
  const filled = lines.map((line) => (isBlankLine(line) ? filler : line));
  return filled.join(eol + eol) + (endsWithNewline ? eol : '');
}

/** Prepares text for pasting into a rich text editor. */
export function prepareForRichTextPaste(
  text: string,
  options: { mode: RichTextPasteMode; filler: string; eol?: Eol },
): string {
  const eol = options.eol ?? detectEol(text);
  return options.mode === 'fillOnly'
    ? fillBlankLines(text, options.filler, eol)
    : toParagraphs(text, options.filler, eol);
}

/** Collapses two or more consecutive newlines (CRLF, LF or CR) into one. */
export function collapseNewlines(text: string): string {
  return text.replace(/(\r\n|\r|\n){2,}/g, '$1');
}

/**
 * Doubles every single newline and leaves runs of newlines as they are.
 * Works line by line so that CRLF text is handled the same way as LF text.
 */
export function doubleSingleNewlines(text: string, eol: Eol = detectEol(text)): string {
  const lines = text.split(NEWLINE);
  if (lines.length === 1) {
    return text;
  }
  let result = lines[0];
  for (let i = 0; i < lines.length - 1; i++) {
    // The newline after lines[i] follows another newline when lines[i] is an
    // empty line in the middle of the text, and precedes another newline when
    // lines[i + 1] is empty and is not the end of the text.
    const precededByNewline = i > 0 && lines[i] === '';
    const followedByNewline = lines[i + 1] === '' && i + 1 < lines.length - 1;
    const separator = precededByNewline || followedByNewline ? eol : eol + eol;
    result += separator + lines[i + 1];
  }
  return result;
}

/** Replaces every semicolon with a newline. */
export function semicolonsToNewlines(text: string, eol: Eol = detectEol(text)): string {
  return text.replace(/;/g, eol);
}
