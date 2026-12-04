import * as vscode from 'vscode';
import {
  Eol,
  FILLERS,
  FillerKind,
  RichTextPasteMode,
  collapseNewlines,
  doubleSingleNewlines,
  fillBlankLines,
  prepareForRichTextPaste,
  semicolonsToNewlines,
} from './formatter';

export function activate(context: vscode.ExtensionContext) {
  context.subscriptions.push(
    vscode.commands.registerCommand('extension.convertDoubleToSingleNewline', () =>
      transformText((text) => collapseNewlines(text)),
    ),
    vscode.commands.registerCommand('extension.convertSingleToDoubleNewline', () =>
      transformText((text, eol) => doubleSingleNewlines(text, eol)),
    ),
    vscode.commands.registerCommand('extension.convertSemicolonToNewline', () =>
      transformText((text, eol) => semicolonsToNewlines(text, eol)),
    ),
    vscode.commands.registerCommand('extension.fillBlankLines', () =>
      transformText((text, eol) => fillBlankLines(text, getRichTextPasteSettings().filler, eol)),
    ),
    vscode.commands.registerCommand('extension.copyForRichTextPaste', copyForRichTextPaste),
  );
}

/** Reads the rich text paste settings, falling back to the defaults. */
function getRichTextPasteSettings(): { mode: RichTextPasteMode; filler: string } {
  const config = vscode.workspace.getConfiguration('lineformatter.richTextPaste');
  const mode = config.get<RichTextPasteMode>('mode', 'doubleAndFill');
  const fillerKind = config.get<FillerKind>('filler', 'fullWidthSpace');
  return {
    mode: mode === 'fillOnly' ? 'fillOnly' : 'doubleAndFill',
    filler: FILLERS[fillerKind] ?? FILLERS.fullWidthSpace,
  };
}

/**
 * Copies the selection (or the whole document) to the clipboard, prepared for
 * pasting into a rich text editor such as Dynamics 365. The document itself is not
 * changed, and only plain text is copied, so no editor colours or fonts follow.
 */
async function copyForRichTextPaste() {
  const target = getTarget();
  if (!target) {
    return;
  }
  const { mode, filler } = getRichTextPasteSettings();
  const prepared = prepareForRichTextPaste(target.text, { mode, filler, eol: target.eol });
  await vscode.env.clipboard.writeText(prepared);

  const lineCount = target.text === '' ? 0 : target.text.replace(/(\r\n|\r|\n)$/, '').split(/\r\n|\r|\n/).length;
  vscode.window.showInformationMessage(
    `LineFormatter: リッチ テキスト貼り付け用にコピーしました (${lineCount} 行)`,
  );
}

/** The text to work on: the selection, or the whole document when nothing is selected. */
function getTarget(): { editor: vscode.TextEditor; range: vscode.Range; text: string; eol: Eol } | undefined {
  const editor = vscode.window.activeTextEditor;
  if (!editor) {
    vscode.window.showErrorMessage('エディタが開かれていません');
    return undefined;
  }
  const document = editor.document;
  const selection = editor.selection;
  const range = selection.isEmpty
    ? new vscode.Range(0, 0, document.lineCount, 0)
    : new vscode.Range(selection.start, selection.end);
  const eol: Eol = document.eol === vscode.EndOfLine.CRLF ? '\r\n' : '\n';
  return { editor, range, text: document.getText(range), eol };
}

function transformText(transform: (text: string, eol: Eol) => string) {
  const target = getTarget();
  if (!target) {
    return;
  }
  const newText = transform(target.text, target.eol);
  if (newText === target.text) {
    return;
  }
  target.editor.edit((editBuilder) => {
    editBuilder.replace(target.range, newText);
  });
}

export function deactivate() {}
