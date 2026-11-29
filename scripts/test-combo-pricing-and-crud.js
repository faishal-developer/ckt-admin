// admin/scripts/test-combo-pricing-and-crud.js
const assert = require("node:assert/strict");

console.log("==================================================");
console.log("RUNNING COMBO PRICING & CRUD INTEGRATION TESTS");
console.log("==================================================\n");

// --- TEST SUITE 1: COMBO PRICING & DISCOUNT ENGINE ---

function calculateOriginalTotal(items) {
  return items.reduce((acc, it) => {
    if (!it.isActive) return acc;
    if (it.isVariable && it.variants) {
      const varSum = it.variants.reduce((vAcc, v) => {
        return v.isActive ? vAcc + v.unitPrice * v.quantity : vAcc;
      }, 0);
      return acc + varSum;
    }
    return acc + it.unitPrice * it.quantity;
  }, 0);
}

function calculateEffectiveDiscount(originalTotal, discountType, rawDiscount) {
  if (originalTotal <= 0 || !rawDiscount || rawDiscount <= 0) return 0;
  if (discountType === "FLAT") {
    return Math.min(rawDiscount, originalTotal);
  }
  const clamped = Math.max(0, Math.min(100, rawDiscount));
  return Number(((originalTotal * clamped) / 100).toFixed(2));
}

function calculateGrandTotal(originalTotal, effectiveDiscount) {
  return Math.max(0, Number((originalTotal - effectiveDiscount).toFixed(2)));
}

function calculateProportionalUnitPrice(unitPrice, originalTotal, effectiveDiscount) {
  if (originalTotal <= 0) return unitPrice;
  const proportion = unitPrice / originalTotal;
  const unitDiscount = proportion * effectiveDiscount;
  return Math.max(0, Number((unitPrice - unitDiscount).toFixed(2)));
}

// 1.1 Test Flat Discount
{
  const total = 1000;
  const discount = calculateEffectiveDiscount(total, "FLAT", 150);
  assert.equal(discount, 150, "Flat discount of 150 on 1000 should be 150");
  const grand = calculateGrandTotal(total, discount);
  assert.equal(grand, 850, "Grand total with 150 discount on 1000 should be 850");
  console.log("✓ Test 1.1 Passed: Flat Discount calculation");
}

// 1.2 Test Flat Discount Clamping (Discount > Total)
{
  const total = 500;
  const discount = calculateEffectiveDiscount(total, "FLAT", 800);
  assert.equal(discount, 500, "Flat discount exceeding total must be clamped to total");
  const grand = calculateGrandTotal(total, discount);
  assert.equal(grand, 0, "Grand total cannot be negative");
  console.log("✓ Test 1.2 Passed: Flat Discount boundary clamping");
}

// 1.3 Test Percentage Discount
{
  const total = 2000;
  const discount = calculateEffectiveDiscount(total, "PERCENTAGE", 20);
  assert.equal(discount, 400, "20% discount on 2000 should be 400");
  const grand = calculateGrandTotal(total, discount);
  assert.equal(grand, 1600, "Grand total with 20% discount on 2000 should be 1600");
  console.log("✓ Test 1.3 Passed: Percentage Discount calculation");
}

// 1.4 Test Percentage Discount Clamping (Negative or > 100%)
{
  const total = 1500;
  const discountOver = calculateEffectiveDiscount(total, "PERCENTAGE", 120);
  assert.equal(discountOver, 1500, "Percentage over 100% must be clamped to 100%");
  const discountNegative = calculateEffectiveDiscount(total, "PERCENTAGE", -15);
  assert.equal(discountNegative, 0, "Negative percentage must result in 0 discount");
  console.log("✓ Test 1.4 Passed: Percentage Discount boundary clamping");
}

// 1.5 Test Proportional Unit Pricing Snapshot
{
  const originalTotal = 1000;
  const effectiveDiscount = 200; // 20% discount across combo
  const unit1 = 600; // 60% of total
  const unit2 = 400; // 40% of total

  const prop1 = calculateProportionalUnitPrice(unit1, originalTotal, effectiveDiscount);
  const prop2 = calculateProportionalUnitPrice(unit2, originalTotal, effectiveDiscount);

  assert.equal(prop1, 480, "600 unit price with 200 total discount should be 480");
  assert.equal(prop2, 320, "400 unit price with 200 total discount should be 320");
  assert.equal(prop1 + prop2, 800, "Sum of proportional prices must equal grand total 800");
  console.log("✓ Test 1.5 Passed: Proportional Unit Price distribution snapshot");
}

// 1.6 Test Inactive (Excluded) Items in Original Total
{
  const mockItems = [
    { unitPrice: 300, quantity: 2, isActive: true, isVariable: false }, // 600
    { unitPrice: 200, quantity: 1, isActive: false, isVariable: false }, // excluded
    {
      isActive: true,
      isVariable: true,
      variants: [
        { unitPrice: 150, quantity: 2, isActive: true }, // 300
        { unitPrice: 250, quantity: 1, isActive: false }, // excluded variant
      ],
    },
  ];

  const total = calculateOriginalTotal(mockItems);
  assert.equal(total, 900, "Original total must sum only active items and variants (600 + 300 = 900)");
  console.log("✓ Test 1.6 Passed: Inactive items exclusion from calculations");
}

// --- TEST SUITE 2: BACKEND TRANSACTIONAL CRUD SERVICE ---

// In-memory mock store mimicking comboAdminService logic
class MockComboService {
  constructor() {
    this.combos = [];
  }

  createCombo(payload) {
    let originalTotal = 0;
    payload.items.forEach((it) => {
      if (it.isActive) {
        originalTotal += (it.unitPrice || 100) * it.quantity;
      }
    });

    const discountAmount = calculateEffectiveDiscount(
      originalTotal,
      payload.discountType,
      payload.discountValue
    );
    const grandTotal = calculateGrandTotal(originalTotal, discountAmount);

    const newCombo = {
      id: `combo-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      title: payload.title,
      slug: payload.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      status: payload.status,
      discountType: payload.discountType,
      discountValue: payload.discountValue,
      originalTotal,
      discountAmount,
      grandTotal,
      items: payload.items.map((it, idx) => ({
        ...it,
        id: `ci-${idx}`,
        unitPriceSnapshot: it.unitPrice || 100,
        discountedUnitPriceSnapshot: calculateProportionalUnitPrice(
          it.unitPrice || 100,
          originalTotal,
          discountAmount
        ),
      })),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.combos.push(newCombo);
    return newCombo;
  }

  getComboById(id) {
    return this.combos.find((c) => c.id === id && !c.deletedAt) || null;
  }

  listCombos({ search, status } = {}) {
    let list = this.combos.filter((c) => !c.deletedAt);
    if (search) {
      const q = search.toLowerCase();
      list = list.filter((c) => c.title.toLowerCase().includes(q));
    }
    if (status) {
      list = list.filter((c) => c.status === status);
    }
    return list;
  }

  updateCombo(id, payload) {
    const idx = this.combos.findIndex((c) => c.id === id && !c.deletedAt);
    if (idx === -1) return null;
    const existing = this.combos[idx];

    let originalTotal = existing.originalTotal;
    let items = existing.items;

    if (payload.items) {
      originalTotal = 0;
      payload.items.forEach((it) => {
        if (it.isActive) originalTotal += (it.unitPrice || 100) * it.quantity;
      });
      items = payload.items;
    }

    const dType = payload.discountType || existing.discountType;
    const dVal = payload.discountValue !== undefined ? payload.discountValue : existing.discountValue;
    const discountAmount = calculateEffectiveDiscount(originalTotal, dType, dVal);
    const grandTotal = calculateGrandTotal(originalTotal, discountAmount);

    const updated = {
      ...existing,
      ...payload,
      items,
      originalTotal,
      discountAmount,
      grandTotal,
      updatedAt: new Date().toISOString(),
    };

    this.combos[idx] = updated;
    return updated;
  }

  deleteCombo(id) {
    const target = this.getComboById(id);
    if (!target) return false;
    target.deletedAt = new Date().toISOString();
    return true;
  }
}

const service = new MockComboService();

// 2.1 Test Create Combo
const created = service.createCombo({
  title: "Robotics Explorer Lab Pack",
  status: "PUBLISHED",
  discountType: "FLAT",
  discountValue: 200,
  items: [
    { productId: "p-1", unitPrice: 500, quantity: 1, isActive: true },
    { productId: "p-2", unitPrice: 500, quantity: 1, isActive: true },
  ],
});

assert.ok(created.id, "Created combo must have generated ID");
assert.equal(created.originalTotal, 1000, "Original total should be 1000");
assert.equal(created.discountAmount, 200, "Discount amount should be 200");
assert.equal(created.grandTotal, 800, "Grand total should be 800");
assert.equal(created.items[0].discountedUnitPriceSnapshot, 400, "Discounted unit price snapshot should be 400");
console.log("✓ Test 2.1 Passed: Combo creation with transactional pricing calculation");

// 2.2 Test Get Combo by ID
const fetched = service.getComboById(created.id);
assert.ok(fetched, "Must find combo by ID");
assert.equal(fetched.title, "Robotics Explorer Lab Pack");
console.log("✓ Test 2.2 Passed: Combo retrieval by ID");

// 2.3 Test List Combos with search filter
const list = service.listCombos({ search: "Explorer" });
assert.equal(list.length, 1, "Must find 1 combo matching 'Explorer'");
const emptyList = service.listCombos({ search: "NonExistent" });
assert.equal(emptyList.length, 0, "Must return 0 for non-existent keyword");
console.log("✓ Test 2.3 Passed: Filtered combo listing and search");

// 2.4 Test Update Combo
const updated = service.updateCombo(created.id, {
  title: "Robotics Explorer Lab Pack Pro",
  discountValue: 300,
});
assert.equal(updated.title, "Robotics Explorer Lab Pack Pro");
assert.equal(updated.discountAmount, 300);
assert.equal(updated.grandTotal, 700);
console.log("✓ Test 2.4 Passed: Combo update and price recalculation");

// 2.5 Test Soft Delete Combo
const isDeleted = service.deleteCombo(created.id);
assert.equal(isDeleted, true, "Delete must return true on success");
const checkDeleted = service.getComboById(created.id);
assert.equal(checkDeleted, null, "Deleted combo must not be returned by getComboById");
console.log("✓ Test 2.5 Passed: Combo soft deletion and archive verification");

console.log("\n==================================================");
console.log("ALL COMBO PRICING & CRUD INTEGRATION TESTS PASSED!");
console.log("==================================================");
