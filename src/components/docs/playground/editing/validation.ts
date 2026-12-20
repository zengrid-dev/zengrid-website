export const variants = [
  {
    id: 'rules',
    label: 'Rule library',
    hint: "Default 'block' mode. Double-click a cell and enter something invalid — Name under 2 chars, a malformed Email, Seats outside 1–500, or a Code that isn't 3 uppercase letters. The editor stays open with a red message until you fix it or press Escape.",
    code: `// In scope (enterprise): cellValidation, validationRules
const v = validationRules;

// Row shape: [name, email, seats, code]
const data = [
  ['Aria Vaskov',  'aria@acme.io',    120, 'ACM'],
  ['Kenji Okafor', 'kenji@globex.co',  48, 'GLX'],
  ['Mira Solano',  'mira@initech.dev',  9, 'INI'],
  ['Dev Ramires',  'dev@umbrella.org', 210, 'UMB'],
];

const grid = new Zengrid(mount, {
  rowCount: data.length,
  rowHeight: 42,
  // 'block' (the default): a bad value keeps the editor open with a message.
  editing: { invalidEditMode: 'block' },
  columns: [
    cellValidation({
      field: 'name', header: 'Name', width: 180, editor: 'text',
      rules: [v.required(), v.minLength(2, 'At least 2 characters')],
    }),
    cellValidation({
      field: 'email', header: 'Email', width: 210, editor: 'text',
      rules: [v.required(), v.email()],
    }),
    cellValidation({
      field: 'seats', header: 'Seats', width: 110, editor: 'number',
      rules: [v.required(), v.min(1), v.max(500)],
    }),
    cellValidation({
      field: 'code', header: 'Code', width: 110, editor: 'text',
      // A hand-written rule via pattern: exactly three uppercase letters.
      rules: [v.pattern(/^[A-Z]{3}$/, 'Three uppercase letters')],
    }),
  ],
});

grid.setData(data);
`,
  },
  {
    id: 'cross-field',
    label: 'Cross-field rules',
    hint: "Rules that read sibling columns via params.data. Edit 'Min' above 'Max' (or 'Max' below 'Min') and the commit is blocked. 'Discount %' is only allowed on the Enterprise plan — try setting it on a Growth row.",
    code: `// validate / rules receive the whole row as params.data.
// Row shape: [plan, minSeats, maxSeats, discount]
const data = [
  ['Enterprise', 25, 500, 15],
  ['Growth',     10, 100,  0],
  ['Starter',     1,  25,  0],
];

const grid = new Zengrid(mount, {
  rowCount: data.length,
  rowHeight: 42,
  editing: { invalidEditMode: 'block' },
  columns: [
    { field: 'plan', header: 'Plan', width: 150, editable: true, editor: 'select',
      editorOptions: { options: ['Starter', 'Growth', 'Enterprise'] } },
    cellValidation({
      field: 'minSeats', header: 'Min', width: 110, editor: 'number',
      rules: [validationRules.required()],
      // data = [plan, min, max, discount] — min can't exceed max.
      validate: ({ value, data }) =>
        Number(value) <= Number(data[2]) || 'Min cannot exceed Max',
    }),
    cellValidation({
      field: 'maxSeats', header: 'Max', width: 110, editor: 'number',
      validate: ({ value, data }) =>
        Number(value) >= Number(data[1]) || 'Max cannot be below Min',
    }),
    cellValidation({
      field: 'discount', header: 'Discount %', width: 130, editor: 'number',
      rules: [validationRules.min(0), validationRules.max(50)],
      // Only Enterprise plans may carry a discount.
      validate: ({ value, data }) =>
        Number(value) === 0 || data[0] === 'Enterprise' ||
        'Discount only on Enterprise',
    }),
  ],
});

grid.setData(data);
`,
  },
  {
    id: 'commit-mode',
    label: "invalidEditMode: 'commit'",
    hint: "Here the grid is set to 'commit': a failing value is written anyway but the cell is flagged red (.zg-cell-invalid) so the error stays visible. Set Seats to 0 and Tab away — the 0 lands but the cell is marked. Switch this to 'revert' to make bad input snap back instead.",
    code: `// invalidEditMode decides what happens to a rejected value.
// 'commit' keeps it but flags the cell; 'revert' would discard it.
const data = [
  ['Acme Corp', 120],
  ['Globex',     48],
  ['Initech',     9],
];

const grid = new Zengrid(mount, {
  rowCount: data.length,
  rowHeight: 42,
  editing: { invalidEditMode: 'commit' },
  columns: [
    { field: 'company', header: 'Company', width: 200, editable: true, editor: 'text' },
    cellValidation({
      field: 'seats', header: 'Seats', width: 130, editor: 'number',
      rules: [validationRules.required(), validationRules.min(1), validationRules.max(500)],
    }),
  ],
});

grid.setData(data);
`,
  },
];
