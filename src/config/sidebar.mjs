export const sidebar = [
  { label: 'Start Here', items: [
    { label: 'Getting Started', slug: 'getting-started' },
    { label: 'Angular Data Grid', slug: 'guides/angular-data-grid' }
  ] },
  {
    label: 'Features',
    items: [
      { label: 'Virtual Scrolling', slug: 'features/virtual-scrolling' },
      { label: 'Theming', slug: 'rendering/theming' },
      {
        label: 'Data & Lifecycle',
        items: [
          { label: 'CSV Export', slug: 'features/import-export/csv-export' },
          { label: 'Server-Side Data', slug: 'features/server-side/row-models' },
          { label: 'Loading States', slug: 'features/accessories/provided-overlays' },
          { label: 'State & Lifecycle', slug: 'features/state-lifecycle' },
          { label: 'Scrolling Performance', slug: 'features/performance/scrolling-performance' }
        ]
      },
      {
        label: 'Rows',
        items: [
          { label: 'Row Data', slug: 'features/rows/row-data' },
          { label: 'Row Sorting', slug: 'features/rows/row-sorting' },
          { label: 'Row Numbers', slug: 'features/rows/row-numbers' },
          { label: 'Row Spanning', slug: 'features/row-spanning' },
          { label: 'Row Pinning', slug: 'features/rows/row-pinning' },
          { label: 'Row Height', slug: 'features/rows/row-height' },
          { label: 'Styling Rows', slug: 'features/rows/styling-rows' },
          { label: 'Row Pagination', slug: 'features/rows/row-pagination' },
          { label: 'Accessing Rows', slug: 'features/rows/accessing-rows' },
          {
            label: 'Row Dragging',
            items: [
              { label: 'Managed Row Dragging', slug: 'features/rows/row-dragging/managed' },
              { label: 'Unmanaged Row Dragging', slug: 'features/rows/row-dragging/unmanaged' },
              { label: 'Row Dragging Customisation', slug: 'features/rows/row-dragging/customisation' },
              { label: 'External DropZone', slug: 'features/rows/row-dragging/external-dropzone' },
              { label: 'Grid to Grid', slug: 'features/rows/row-dragging/grid-to-grid' }
            ]
          },
          { label: 'Full-Row Cells', slug: 'features/rows/full-row-cells' }
        ]
      },
      {
        label: 'Columns',
        items: [
          {
            label: 'Basics',
            items: [
              { label: 'Configuration', slug: 'features/columns/configuration' },
              { label: 'Column Definitions', slug: 'features/columns/column-definitions' }
            ]
          },
          {
            label: 'Display',
            items: [
              { label: 'Headers', slug: 'features/columns/column-headers' },
              { label: 'Sizing & Resizing', slug: 'features/columns/column-sizing' },
              { label: 'Custom Cell Components', slug: 'features/columns/custom-components' },
              { label: 'Column Spanning', slug: 'features/columns/column-spanning' }
            ]
          },
          {
            label: 'Interaction',
            items: [
              { label: 'Column Moving', slug: 'features/columns/column-moving' },
              { label: 'Column Pinning', slug: 'features/columns/column-pinning' },
              { label: 'Column State', slug: 'features/columns/column-state' }
            ]
          },
          {
            label: 'Advanced',
            items: [
              { label: 'Column Groups', slug: 'features/columns/column-groups' },
              { label: 'Auto-Generate Columns', slug: 'features/columns/auto-generate-columns' },
              { label: 'Calculated Columns', slug: 'features/columns/calculated-columns' }
            ]
          }
        ]
      },
      {
        label: 'Cells',
        items: [
          {
            label: 'Cell Content',
            items: [
              { label: 'Getting Values', slug: 'features/cells/getting-values' },
              { label: 'Text Formatting', slug: 'features/cells/text-formatting' },
              { label: 'Cell Components', slug: 'features/cells/cell-components' }
            ]
          },
          { label: 'Notes', slug: 'features/cells/notes' },
          { label: 'Styling Cells', slug: 'features/cells/styling-cells' },
          { label: 'Highlighting Changes', slug: 'features/cells/highlighting-changes' },
          { label: 'Tooltips', slug: 'features/cells/tooltips' },
          { label: 'Expressions', slug: 'features/cells/expressions' },
          { label: 'View Refresh', slug: 'features/cells/view-refresh' }
        ]
      },
      {
        label: 'Filters',
        items: [
          { label: 'Overview', slug: 'features/filters/overview' },
          { label: 'Quick Filter', slug: 'features/filters/quick-filter' },
          { label: 'Filter API', slug: 'features/filters/api' },
          { label: 'Column Filters', slug: 'features/filters/column-filters' },
          { label: 'Text Filter', slug: 'features/filters/text-filter' },
          { label: 'Number Filter', slug: 'features/filters/number-filter' },
          { label: 'BigInt Filter', slug: 'features/filters/bigint-filter' },
          { label: 'Date Filter', slug: 'features/filters/date-filter' },
          { label: 'List Filter', slug: 'features/filters/list-filter' },
          { label: 'Value List', slug: 'features/filters/value-list' },
          { label: 'Data Updates', slug: 'features/filters/data-updates' },
          { label: 'Hierarchical Values', slug: 'features/filters/hierarchical-values' },
          { label: 'Filter Search', slug: 'features/filters/filter-search' },
          { label: 'Selection Mode', slug: 'features/filters/selection-mode' },
          { label: 'List Filter API', slug: 'features/filters/list-filter-api' },
          { label: 'Filter Styling', slug: 'features/filters/filter-styling' },
          { label: 'Filter Templates', slug: 'features/filters/filter-templates' }
        ]
      },
      {
        label: 'Selection',
        items: [
          { label: 'Overview', slug: 'features/selection/overview' },
          { label: 'Row Selection', slug: 'features/selection/row-selection' },
          { label: 'Single Row Selection', slug: 'features/selection/single-row' },
          { label: 'Multi-Row Selection', slug: 'features/selection/multi-row' },
          { label: 'Cell Selection', slug: 'features/selection/cell-selection' },
          { label: 'Column Selection', slug: 'features/selection/column-selection' },
          { label: 'Range Selection', slug: 'features/selection/range-handle' },
          { label: 'Fill Handle', slug: 'features/selection/fill-handle' },
          { label: 'API Reference', slug: 'features/selection/row-api' }
        ]
      },
      {
        label: 'Editing',
        items: [
          { label: 'Overview', slug: 'features/editing/overview' },
          { label: 'Start / Stop Editing', slug: 'features/editing/start-stop' },
          { label: 'Parsing Values', slug: 'features/editing/parsing-values' },
          { label: 'Saving Values', slug: 'features/editing/saving-values' },
          { label: 'Edit Components', slug: 'features/editing/edit-components' },
          {
            label: 'Provided Cell Editors',
            items: [
              { label: 'Text Editor', slug: 'features/editing/provided/text' },
              { label: 'Large Text Editor', slug: 'features/editing/provided/large-text' },
              { label: 'Number Editor', slug: 'features/editing/provided/number' },
              { label: 'Date Editors', slug: 'features/editing/provided/date' },
              { label: 'Checkbox Editor', slug: 'features/editing/provided/checkbox' },
              { label: 'Select Editor', slug: 'features/editing/provided/select' },
              { label: 'Search Select Editor', slug: 'features/editing/provided/search-select' }
            ]
          },
          { label: 'Customisation', slug: 'features/editing/customisation' },
          { label: 'Async Values', slug: 'features/editing/async-values' },
          { label: 'Undo / Redo Edits', slug: 'features/editing/undo-redo' },
          { label: 'Full Row', slug: 'features/editing/full-row' },
          { label: 'Validation', slug: 'features/editing/validation' },
          { label: 'Batch Updates by Row ID', slug: 'features/editing/batch/row-data' }
        ]
      },
      {
        label: 'Interactivity',
        items: [
          { label: 'Keyboard Navigation', slug: 'features/interactivity/keyboard-navigation' },
          { label: 'Accessibility (ARIA)', slug: 'features/interactivity/accessibility' }
        ]
      },
      {
        label: 'Row Grouping',
        items: [
          { label: 'Overview', slug: 'features/row-grouping/overview' },
          { label: 'Grouping Data', slug: 'features/row-grouping/grouping-data' },
          { label: 'Group Display Types', slug: 'features/row-grouping/group-display-types' },
          { label: 'Single Column', slug: 'features/row-grouping/single-column' },
          { label: 'Multiple Columns', slug: 'features/row-grouping/multiple-columns' },
          { label: 'Group Rows', slug: 'features/row-grouping/group-rows' },
          { label: 'Grouping Toolbar', slug: 'features/row-grouping/grouping-toolbar' },
          { label: 'Expanding Groups', slug: 'features/row-grouping/expanding-groups' }
        ]
      }
    ]
  },
  {
    label: 'Reference',
    items: [
      { label: 'Feature Matrix', slug: 'feature-matrix' },
      { label: 'Release Notes', slug: 'release-notes' }
    ]
  }
];
