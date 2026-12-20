/**
 * Unlock the licensed `@zengrid/enterprise` features with an ephemeral, in-browser
 * evaluation license so they run in the docs demo. Memoised so the license is
 * minted and the LicenseManager configured exactly once per page (its verifier
 * seals on first configure). No private key ships — the demo self-issues the key
 * at runtime, exactly as the test suite does.
 */
let licensePromise: Promise<void> | null = null;
function ensureEvalLicense() {
  if (!licensePromise) {
    licensePromise = (async () => {
      const lic = await import('@zengrid/license');
      const keys = lic.generateLicenseKeyPair();
      lic.LicenseManager.instance.configure({ publicKey: keys.publicKey });
      lic.LicenseManager.instance.setLicenseKey(
        lic.encodeLicenseKey(
          {
            licensee: 'ZenGrid Docs (evaluation)',
            edition: 'enterprise',
            features: ['*'],
            issuedAt: Date.now() - 1000,
            expiresAt: null,
            keyVersion: 1,
          },
          keys.privateKey
        )
      );
    })();
  }
  return licensePromise;
}


const enterpriseNames = [
  'rowNumberColumn', 'rowSpanning', 'rowPinning', 'RowPinManager',
  'rowStyling', 'cellStyling', 'RowDragManager', 'rowDragColumn',
  'columnPinning', 'ColumnPinManager', 'ColumnStateManager', 'columnGroups',
  'autoGenerateColumns', 'calculatedColumn', 'changeHighlight', 'cellNotes',
  'fullWidthRows', 'bigintFilter', 'setFilter', 'attachSetFilterUpdates',
  'setFilterApi', 'filterTheme', 'filterTemplates', 'FilterTemplateBar',
  'numberEditor', 'dateEditor', 'checkboxEditor', 'selectEditor',
  'richSelectEditor', 'popupEditor', 'undoRedo', 'fullRowEditing',
  'cellValidation', 'validationRules', 'rowGrouping', 'rowGroupPanel',
  'batchRowData', 'rangeHandle', 'fillHandle',
 ];

export async function enterpriseScope(zg: Record<string, unknown>) {
  await ensureEvalLicense();
  return Object.fromEntries(enterpriseNames.map(name => [name, zg[name]]));
}
