interface ThemeDeps {
  EditorView: typeof import('@codemirror/view').EditorView;
  HighlightStyle: typeof import('@codemirror/language').HighlightStyle;
  syntaxHighlighting: typeof import('@codemirror/language').syntaxHighlighting;
  tags: typeof import('@lezer/highlight').tags;
}

export function buildEditorTheme({ EditorView, HighlightStyle, syntaxHighlighting, tags: t }: ThemeDeps) {
  const highlight = HighlightStyle.define([
    { tag: t.comment, color: '#9bacc6', fontStyle: 'italic' },
    { tag: [t.keyword, t.operatorKeyword, t.modifier, t.definitionKeyword, t.controlKeyword], color: '#9dbaff' },
    { tag: [t.string, t.special(t.string)], color: '#86dfca' },
    { tag: [t.function(t.variableName), t.className, t.typeName, t.namespace], color: '#abcfff' },
    { tag: [t.number, t.bool, t.null, t.atom], color: '#ffd28d' },
    { tag: [t.propertyName, t.definition(t.propertyName)], color: '#ddedff' },
    { tag: [t.punctuation, t.bracket, t.brace], color: '#bdcbe0' },
    { tag: t.variableName, color: '#edf3ff' },
  ]);

  const theme = EditorView.theme(
    {
      '&': { color: '#edf3ff', backgroundColor: '#111928', fontSize: '0.82rem' },
      '.cm-scroller': {
        fontFamily: '"Geist Mono Variable", ui-monospace, monospace',
        lineHeight: '1.7',
      },
      '.cm-content': { caretColor: '#89acff' },
      '.cm-gutters': { backgroundColor: '#0d1421', color: '#8695ab', border: 'none' },
      '.cm-activeLine': { backgroundColor: '#ffffff08' },
      '.cm-activeLineGutter': { backgroundColor: '#ffffff0f', color: '#9bacc6' },
      '&.cm-focused': { outline: 'none' },
      '.cm-cursor': { borderLeftColor: '#89acff' },
      '.cm-selectionBackground, .cm-content ::selection': { backgroundColor: '#89acff40' },
      '&.cm-focused .cm-selectionBackground': { backgroundColor: '#89acff40' },
    },
    { dark: true }
  );

  return [syntaxHighlighting(highlight), theme];
}
