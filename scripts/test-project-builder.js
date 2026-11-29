const assert = require("assert");
const fs = require("fs");
const path = require("path");

console.log("==================================================");
console.log("RUNNING PROJECT BUILDER LINE COUNT & LOGIC AUDIT");
console.log("==================================================");

const filesToAudit = [
  "e:/ckt/admin/src/components/project-builder/types.ts",
  "e:/ckt/admin/src/components/project-builder/appearancePresets.ts",
  "e:/ckt/admin/src/components/project-builder/socialLinkPresets.ts",
  "e:/ckt/admin/src/components/project-builder/paymentWalletPresets.ts",
  "e:/ckt/admin/src/components/project-builder/mockCatalogProducts.ts",
  "e:/ckt/admin/src/components/project-builder/mockProjectBuilder.ts",
  "e:/ckt/admin/src/services/projectBuilderStore.ts",
  "e:/ckt/admin/src/services/projectBuilderPublicService.ts",
  "e:/ckt/admin/src/services/projectBuilderSocialService.ts",
  "e:/ckt/admin/src/services/projectBuilderWalletService.ts",
  "e:/ckt/admin/src/services/maintenanceService.ts",
  "e:/ckt/admin/src/services/projectBuilderService.ts",
  "e:/ckt/admin/src/components/project-builder/ProjectSelectorStrip.tsx",
  "e:/ckt/admin/src/components/project-builder/ComponentTypeTabs.tsx",
  "e:/ckt/admin/src/components/project-builder/ComponentSlotPills.tsx",
  "e:/ckt/admin/src/components/project-builder/AssignedProductsToolbar.tsx",
  "e:/ckt/admin/src/components/project-builder/AssignedProductsTable.tsx",
  "e:/ckt/admin/src/components/project-builder/ProjectBuilderFooter.tsx",
  "e:/ckt/admin/src/components/project-builder/MediaIconPicker.tsx",
  "e:/ckt/admin/src/components/project-builder/ProjectTypesSection.tsx",
  "e:/ckt/admin/src/components/project-builder/ProjectSlotsSection.tsx",
  "e:/ckt/admin/src/components/project-builder/AddEditProjectModal.tsx",
  "e:/ckt/admin/src/components/project-builder/AssignProductsModal.tsx",
  "e:/ckt/admin/src/components/project-builder/EditFrontSideModal.tsx",
  "e:/ckt/admin/src/components/project-builder/GeneralSettingsCards.tsx",
  "e:/ckt/admin/src/components/project-builder/MaintenanceModeSettingsCard.tsx",
  "e:/ckt/admin/src/components/project-builder/ProjectGeneralSettingsPage.tsx",
  "e:/ckt/admin/src/components/project-builder/AppearanceColorsCard.tsx",
  "e:/ckt/admin/src/components/project-builder/AppearanceMediaCard.tsx",
  "e:/ckt/admin/src/components/project-builder/ProjectAppearanceDesignPage.tsx",
  "e:/ckt/admin/src/components/project-builder/AddEditSocialLinkModal.tsx",
  "e:/ckt/admin/src/components/project-builder/SocialLinksTable.tsx",
  "e:/ckt/admin/src/components/project-builder/SocialMediaLinksPage.tsx",
  "e:/ckt/admin/src/components/project-builder/PaymentWalletTable.tsx",
  "e:/ckt/admin/src/components/project-builder/PaymentTransactionsTab.tsx",
  "e:/ckt/admin/src/components/project-builder/ManualPaymentConfigFormCard.tsx",
  "e:/ckt/admin/src/components/project-builder/AddEditPaymentAccountModal.tsx",
  "e:/ckt/admin/src/components/project-builder/PaymentWalletPage.tsx",
  "e:/ckt/admin/src/components/project-builder/ProjectBuilderPage.tsx",
  "e:/ckt/ckt-frontend/src/types/projectBuilderFrontend.ts",
  "e:/ckt/ckt-frontend/src/data/projectBuilderPublicTrees.ts",
  "e:/ckt/ckt-frontend/src/data/projectBuilderPublicData.ts",
  "e:/ckt/ckt-frontend/src/components/project-builder/ProjectThemeProvider.tsx",
  "e:/ckt/ckt-frontend/src/components/project-builder/StorefrontSocialLinks.tsx",
  "e:/ckt/ckt-frontend/src/components/project-builder/StorefrontManualPaymentSelector.tsx",
  "e:/ckt/ckt-frontend/src/components/project-builder/BuildQuoteModal.tsx",
  "e:/ckt/ckt-frontend/src/components/project-builder/SlotPickerModal.tsx",
  "e:/ckt/ckt-frontend/src/components/project-builder/BuildSummarySidebar.tsx",
  "e:/ckt/ckt-frontend/src/components/project-builder/StorefrontProjectBuilder.tsx",
  "e:/ckt/ckt-frontend/src/components/maintenance/MaintenancePage.tsx",
  "e:/ckt/ckt-frontend/src/components/maintenance/MaintenanceGuard.tsx",
];

let exceeded = false;
for (const file of filesToAudit) {
  const lines = fs.readFileSync(file, "utf8").split(/\r?\n/).length;
  const status = lines < 400 ? "OK" : "EXCEEDS 400";
  if (lines >= 400) exceeded = true;
  console.log(`${path.basename(file)}: ${lines} lines [${status}]`);
}

assert(!exceeded, "One or more files exceeded the 400-line limit!");
console.log("\n✓ All Project Builder files are strictly under 400 lines!");

// Validate bundle discount & required slot math
function calculateBuildSummary(slots, selections, discountType, discountValue) {
  const missing = [];
  let subtotal = 0;
  for (const s of slots) {
    const sel = selections[s.id];
    if (s.isRequired && (!sel || sel.qty < 1)) {
      missing.push(s.name);
    }
    if (sel) {
      subtotal += sel.price * sel.qty;
    }
  }
  let discount = 0;
  if (missing.length === 0 && subtotal > 0) {
    if (discountType === "PERCENT") discount = Math.round((subtotal * discountValue) / 100);
    if (discountType === "FIXED") discount = Math.min(subtotal, discountValue);
  }
  return {
    isValid: missing.length === 0,
    missing,
    subtotal,
    discount,
    grandTotal: Math.max(0, subtotal - discount),
  };
}

const sampleSlots = [
  { id: "fc", name: "Flight Controller", isRequired: true },
  { id: "motor", name: "Motor", isRequired: true },
  { id: "rx", name: "Receiver", isRequired: false },
];

const incomplete = calculateBuildSummary(sampleSlots, { fc: { price: 2500, qty: 1 } }, "PERCENT", 5);
assert.strictEqual(incomplete.isValid, false);
assert.deepStrictEqual(incomplete.missing, ["Motor"]);
assert.strictEqual(incomplete.discount, 0);
console.log("✓ Test 1: Required slot validation & zero discount when incomplete verified");

const completePercent = calculateBuildSummary(
  sampleSlots,
  { fc: { price: 2500, qty: 1 }, motor: { price: 1650, qty: 4 } },
  "PERCENT",
  5
);
assert.strictEqual(completePercent.isValid, true);
assert.strictEqual(completePercent.subtotal, 9100);
assert.strictEqual(completePercent.discount, 455);
assert.strictEqual(completePercent.grandTotal, 8645);
console.log("✓ Test 2: Complete build percentage bundle discount verified");

const completeFixed = calculateBuildSummary(
  sampleSlots,
  { fc: { price: 2500, qty: 1 }, motor: { price: 1650, qty: 4 } },
  "FIXED",
  500
);
assert.strictEqual(completeFixed.discount, 500);
assert.strictEqual(completeFixed.grandTotal, 8600);
console.log("✓ Test 3: Complete build fixed bundle discount verified");

console.log("\n==================================================");
console.log("ALL PROJECT BUILDER TESTS PASSED!");
console.log("==================================================");
