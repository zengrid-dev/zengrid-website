/** A control button that acts on the live grid without editing the snippet. */
export interface DemoControl {
  label: string;
  /** JS run with (grid, zg, rows) in scope — e.g. `grid.sort.clear()`. */
  action: string;
}

/** One switchable example within a playground. */
export interface DemoVariant {
  id: string;
  label: string;
  /** Leave theme selection to the snippet. */
  ownTheme?: boolean;
  /** Short, plain-text pointer at what to tweak for this variant. */
  hint?: string;
  /**
   * The editable snippet. In scope: report(message), Zengrid, mount, mountGrid, rows, currency,
   * chips, zg. `mountGrid(el, options)` builds a second grid the engine themes
   * and disposes alongside the primary one (for multi-grid demos like
   * grid-to-grid dragging).
   * Enterprise playgrounds (`enterprise` prop) also get `rowNumberColumn`,
   * `rowSpanning`, `rowPinning`, `RowPinManager`, `rowStyling`, `cellStyling`,
   * `RowDragManager`, `rowDragColumn`, `columnPinning`, `ColumnPinManager`,
   * `ColumnStateManager`, `columnGroups`, `autoGenerateColumns`,
   * `calculatedColumn`, `changeHighlight`, `cellNotes`, `fullWidthRows`,
   * `bigintFilter`, `setFilter`, `attachSetFilterUpdates`, `setFilterApi`,
   * `filterTheme`, `filterTemplates`, `FilterTemplateBar`, `numberEditor`,
   * `dateEditor`, `checkboxEditor`, `selectEditor`, `richSelectEditor`,
   * `popupEditor`, `undoRedo`, `fullRowEditing`, `cellValidation`,
   * `validationRules` and `rowGrouping`.
   */
  code: string;
  controls?: DemoControl[];
}
