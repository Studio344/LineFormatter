import * as assert from 'assert';
import {
  FILLERS,
  collapseNewlines,
  doubleSingleNewlines,
  fillBlankLines,
  isBlankLine,
  prepareForRichTextPaste,
  semicolonsToNewlines,
  toParagraphs,
} from '../formatter';

const FW = FILLERS.fullWidthSpace;
const NBSP = FILLERS.nbsp;

suite('isBlankLine', () => {
  test('treats empty and whitespace-only lines as blank', () => {
    for (const line of ['', ' ', '\t', '  \t ', FW, NBSP, '​', ` ${FW} `]) {
      assert.strictEqual(isBlankLine(line), true, JSON.stringify(line));
    }
  });

  test('treats lines with visible text as not blank', () => {
    for (const line of ['a', ' a ', `${FW}あ`, '-----']) {
      assert.strictEqual(isBlankLine(line), false, JSON.stringify(line));
    }
  });
});

suite('fillBlankLines', () => {
  test('puts the filler on blank lines and keeps single newlines', () => {
    assert.strictEqual(fillBlankLines('a\nb\n\nc', FW), `a\nb\n${FW}\nc`);
  });

  test('fills every line of a run of blank lines', () => {
    assert.strictEqual(fillBlankLines('a\n\n\nb', FW), `a\n${FW}\n${FW}\nb`);
  });

  test('replaces whitespace-only lines with a single filler', () => {
    assert.strictEqual(fillBlankLines('a\n  \t\nb', FW), `a\n${FW}\nb`);
  });

  test('keeps the trailing newline as a terminator', () => {
    assert.strictEqual(fillBlankLines('a\n\nb\n', FW), `a\n${FW}\nb\n`);
  });

  test('keeps CRLF line endings', () => {
    assert.strictEqual(fillBlankLines('a\r\n\r\nb\r\n', FW), `a\r\n${FW}\r\nb\r\n`);
  });

  test('is idempotent', () => {
    const once = fillBlankLines('a\n\nb\n \nc', FW);
    assert.strictEqual(fillBlankLines(once, FW), once);
  });

  test('can use a no-break space', () => {
    assert.strictEqual(fillBlankLines('a\n\nb', NBSP), `a\n${NBSP}\nb`);
  });

  test('leaves empty text alone', () => {
    assert.strictEqual(fillBlankLines('', FW), '');
  });
});

suite('toParagraphs', () => {
  test('separates every line with an empty line and fills blank lines', () => {
    assert.strictEqual(toParagraphs('a\nb\n\nc', FW), `a\n\nb\n\n${FW}\n\nc`);
  });

  test('keeps CRLF line endings and the trailing newline', () => {
    assert.strictEqual(toParagraphs('a\r\n\r\nb\r\n', FW), `a\r\n\r\n${FW}\r\n\r\nb\r\n`);
  });

  test('keeps a single line unchanged', () => {
    assert.strictEqual(toParagraphs('abc', FW), 'abc');
  });
});

suite('prepareForRichTextPaste', () => {
  const sample = [
    '当該 MC の引用を以下に記載させていただきましたので、ご確認くださいますようお願いいたします。',
    '',
    '----- MC1535647 引用ここから -----',
    'Description:',
    'Refer to MC1559638 for details on Copilot Workspaces.',
    '',
    '[What and why]',
  ].join('\n');

  test('fillOnly mode keeps every line and marks the blank ones', () => {
    const out = prepareForRichTextPaste(sample, { mode: 'fillOnly', filler: FW });
    assert.deepStrictEqual(out.split('\n'), [
      '当該 MC の引用を以下に記載させていただきましたので、ご確認くださいますようお願いいたします。',
      FW,
      '----- MC1535647 引用ここから -----',
      'Description:',
      'Refer to MC1559638 for details on Copilot Workspaces.',
      FW,
      '[What and why]',
    ]);
  });

  test('doubleAndFill mode gives one paragraph per original line', () => {
    const out = prepareForRichTextPaste(sample, { mode: 'doubleAndFill', filler: FW });
    const paragraphs = out.split('\n\n');
    assert.strictEqual(paragraphs.length, sample.split('\n').length);
    assert.strictEqual(paragraphs[1], FW);
    assert.strictEqual(paragraphs[5], FW);
    // No paragraph is empty, so no blank line can be dropped by the editor.
    assert.ok(paragraphs.every((p) => p !== ''));
  });

  test('uses the given end of line', () => {
    const out = prepareForRichTextPaste('a\n\nb', { mode: 'fillOnly', filler: FW, eol: '\r\n' });
    assert.strictEqual(out, `a\r\n${FW}\r\nb`);
  });
});

suite('doubleSingleNewlines', () => {
  test('doubles single newlines and keeps existing runs', () => {
    assert.strictEqual(doubleSingleNewlines('a\nb\n\nc'), 'a\n\nb\n\nc');
  });

  test('treats CRLF text the same as LF text', () => {
    // The previous regex turned this into "a\r\n\r\n\nb", adding a stray LF.
    assert.strictEqual(doubleSingleNewlines('a\r\n\r\nb'), 'a\r\n\r\nb');
    assert.strictEqual(doubleSingleNewlines('a\r\nb\r\n\r\nc'), 'a\r\n\r\nb\r\n\r\nc');
  });

  test('matches the previous behaviour on LF text', () => {
    const legacy = (text: string) => text.replace(/(?<!\r?\n)(\r?\n)(?!\r?\n)/g, '$1$1');
    for (const text of ['a\nb', 'a\n\nb', 'a\n\n\nb', '\na', 'a\n', 'a\nb\n', '\n\na\nb\n\n', 'abc']) {
      assert.strictEqual(doubleSingleNewlines(text), legacy(text), JSON.stringify(text));
    }
  });
});

suite('collapseNewlines', () => {
  test('collapses runs of LF and CRLF newlines', () => {
    assert.strictEqual(collapseNewlines('a\n\n\nb\nc'), 'a\nb\nc');
    assert.strictEqual(collapseNewlines('a\r\n\r\nb'), 'a\r\nb');
  });
});

suite('semicolonsToNewlines', () => {
  test('replaces semicolons with newlines', () => {
    assert.strictEqual(semicolonsToNewlines('a;b;c'), 'a\nb\nc');
  });
});
