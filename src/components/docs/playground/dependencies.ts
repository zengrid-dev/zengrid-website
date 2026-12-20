import { buildEditorTheme } from './editor-theme';

export async function loadDependencies(enterprise: boolean) {
  const [
    { EditorView, basicSetup },
    { keymap },
    { javascript },
    langMod,
    highlightMod,
    zg,
  ] = await Promise.all([
    import('codemirror'),
    import('@codemirror/view'),
    import('@codemirror/lang-javascript'),
    import('@codemirror/language'),
    import('@lezer/highlight'),
    enterprise ? import('@zengrid/enterprise') : import('@zengrid/core'),
  ]);
  const { Zengrid, NumberRenderer, ChipRenderer } = zg;
  const editorTheme = buildEditorTheme({
    EditorView,
    HighlightStyle: langMod.HighlightStyle,
    syntaxHighlighting: langMod.syntaxHighlighting,
    tags: highlightMod.tags,
  });

  const chips = new ChipRenderer({
    size: 'small',
    chips: (params: { value: unknown }) => {
      const key = String(params.value).toLowerCase();
      const cs = getComputedStyle(document.documentElement);
      return [
        {
          label: String(params.value),
          color: cs.getPropertyValue(`--pill-${key}-bg`).trim() || '#eee',
          textColor: cs.getPropertyValue(`--pill-${key}-ink`).trim() || '#333',
        },
      ];
    },
  });
  const currency = new NumberRenderer({ style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

  return { EditorView, basicSetup, keymap, javascript, editorTheme, zg, Zengrid, chips, currency };
}
