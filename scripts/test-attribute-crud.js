// admin/scripts/test-attribute-crud.js

const assert = require('assert');

// Test data and service logic simulation matching AttributeAdminService
const INITIAL_MOCK_ATTRIBUTES = [
  {
    id: 'attr-001',
    attributeCode: 1,
    displayId: '#ATTR-001',
    attributeSetName: 'Shirt Size',
    attributeName: 'Size',
    slug: 'shirt-size-size',
    categoryId: 'cat-001',
    category: { id: 'cat-001', name: 'Clothing & Apparel' },
    values: [
      { id: 'val-101', value: 'S', sortOrder: 1 },
      { id: 'val-102', value: 'M', sortOrder: 2 },
      { id: 'val-103', value: 'L', sortOrder: 3 },
      { id: 'val-104', value: 'XL', sortOrder: 4 },
      { id: 'val-105', value: 'XXL', sortOrder: 5 },
    ],
    isActive: true,
    frontView: true,
    totalProducts: 48,
    createdAt: '2026-11-20T10:00:00.000Z',
    updatedAt: '2026-11-25T14:30:00.000Z',
  },
  {
    id: 'attr-002',
    attributeCode: 2,
    displayId: '#ATTR-002',
    attributeSetName: 'Circuit Color',
    attributeName: 'Circuit Color',
    slug: 'circuit-color-circuit-color',
    categoryId: 'cat-002',
    category: { id: 'cat-002', name: 'Electronics & DIY' },
    values: [
      { id: 'val-201', value: 'Red', sortOrder: 1 },
      { id: 'val-202', value: 'White', sortOrder: 2 },
      { id: 'val-203', value: 'Green', sortOrder: 3 },
    ],
    isActive: true,
    frontView: true,
    totalProducts: 32,
    createdAt: '2026-11-21T11:15:00.000Z',
    updatedAt: '2026-11-26T09:20:00.000Z',
  },
  {
    id: 'attr-003',
    attributeCode: 3,
    displayId: '#ATTR-003',
    attributeSetName: 'Shoe Size',
    attributeName: 'Size',
    slug: 'shoe-size-size',
    categoryId: 'cat-003',
    category: { id: 'cat-003', name: 'Footwear' },
    values: [
      { id: 'val-301', value: '38', sortOrder: 1 },
      { id: 'val-302', value: '39', sortOrder: 2 },
      { id: 'val-303', value: '40', sortOrder: 3 },
    ],
    isActive: false,
    frontView: false,
    totalProducts: 19,
    createdAt: '2026-11-22T08:30:00.000Z',
    updatedAt: '2026-11-26T12:00:00.000Z',
  },
];

let store = JSON.parse(JSON.stringify(INITIAL_MOCK_ATTRIBUTES));

function getAttributes(options = {}) {
  const page = Math.max(1, options.page || 1);
  const limit = Math.min(100, Math.max(1, options.limit || 10));
  let result = [...store];

  if (options.search && options.search.trim()) {
    const q = options.search.toLowerCase().trim();
    result = result.filter(
      (a) =>
        a.attributeSetName.toLowerCase().includes(q) ||
        a.attributeName.toLowerCase().includes(q) ||
        a.displayId.toLowerCase().includes(q) ||
        String(a.attributeCode).includes(q) ||
        a.values.some((v) => v.value.toLowerCase().includes(q))
    );
  }

  if (options.status && options.status !== 'all') {
    const target = options.status === 'active';
    result = result.filter((a) => a.isActive === target);
  }

  if (options.categoryId) {
    result = result.filter((a) => a.categoryId === options.categoryId);
  }

  const sort = options.sortBy || 'newest';
  result.sort((a, b) => {
    switch (sort) {
      case 'newest': return new Date(b.createdAt) - new Date(a.createdAt);
      case 'oldest': return new Date(a.createdAt) - new Date(b.createdAt);
      case 'set_asc': return a.attributeSetName.localeCompare(b.attributeSetName);
      case 'name_asc': return a.attributeName.localeCompare(b.attributeName);
      case 'values_desc': return b.values.length - a.values.length;
      default: return 0;
    }
  });

  const total = result.length;
  const totalPages = Math.ceil(total / limit) || 1;
  const startIndex = (page - 1) * limit;
  const paginated = result.slice(startIndex, startIndex + limit);

  return { data: paginated, meta: { total, page, limit, totalPages } };
}

function getNextAttributeCode() {
  const max = store.reduce((m, a) => Math.max(m, a.attributeCode || 0), 0);
  const next = max + 1;
  return { nextAttributeCode: next, nextId: `#ATTR-${String(next).padStart(3, '0')}` };
}

function createAttribute(dto) {
  const { nextAttributeCode, nextId } = getNextAttributeCode();
  const cleanValues = (dto.values || []).map((v, i) => ({
    id: `val-${Date.now()}-${i + 1}`,
    value: v.trim(),
    sortOrder: i + 1,
  }));
  const item = {
    id: `attr-${Date.now()}`,
    attributeCode: nextAttributeCode,
    displayId: nextId,
    attributeSetName: dto.attributeSetName.trim(),
    attributeName: dto.attributeName.trim(),
    slug: `${dto.attributeSetName.toLowerCase()}-${dto.attributeName.toLowerCase()}`,
    categoryId: dto.categoryId || null,
    values: cleanValues,
    isActive: dto.isActive !== undefined ? dto.isActive : true,
    frontView: dto.frontView !== undefined ? dto.frontView : true,
    totalProducts: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  store.unshift(item);
  return item;
}

function updateAttribute(id, dto) {
  const idx = store.findIndex((a) => a.id === id);
  if (idx === -1) return null;
  const existing = store[idx];
  let updatedValues = existing.values;
  if (dto.values) {
    updatedValues = dto.values.map((v, i) => ({
      id: `val-upd-${i + 1}`,
      value: v.trim(),
      sortOrder: i + 1,
    }));
  }
  const updated = {
    ...existing,
    ...dto,
    values: updatedValues,
    updatedAt: new Date().toISOString(),
  };
  store[idx] = updated;
  return updated;
}

function toggleAttributeStatus(id, field = 'isActive') {
  const item = store.find((a) => a.id === id);
  if (!item) return null;
  item[field] = !item[field];
  item.updatedAt = new Date().toISOString();
  return item;
}

function deleteAttribute(id) {
  const initLen = store.length;
  store = store.filter((a) => a.id !== id);
  return store.length < initLen;
}

console.log('==================================================');
console.log('RUNNING PRODUCT ATTRIBUTE CRUD INTEGRATION TESTS');
console.log('==================================================\n');

// Test 1: Default list
const list1 = getAttributes();
assert.strictEqual(list1.data.length, 3, 'Should return 3 initial attributes');
assert.strictEqual(list1.meta.total, 3, 'Meta total should be 3');
console.log('✓ Test 1: Paginated attribute list verified');

// Test 2: Search by set name, name, displayId, or value
const s1 = getAttributes({ search: 'Circuit' });
assert.strictEqual(s1.data.length, 1, 'Search by set name failed');
assert.strictEqual(s1.data[0].displayId, '#ATTR-002');

const s2 = getAttributes({ search: 'XL' }); // search by value
assert.strictEqual(s2.data.length, 1, 'Search by value failed');
assert.strictEqual(s2.data[0].attributeSetName, 'Shirt Size');

const s3 = getAttributes({ search: '#ATTR-003' }); // search by ID
assert.strictEqual(s3.data.length, 1, 'Search by displayId failed');
console.log('✓ Test 2: Multi-field search (SetName, Value, ID) verified');

// Test 3: Status filtering
const activeList = getAttributes({ status: 'active' });
assert.strictEqual(activeList.data.length, 2, 'Active filter failed');
const inactiveList = getAttributes({ status: 'inactive' });
assert.strictEqual(inactiveList.data.length, 1, 'Inactive filter failed');
console.log('✓ Test 3: Status tab filtering (All / Active / Inactive) verified');

// Test 4: Category filtering
const catList = getAttributes({ categoryId: 'cat-001' });
assert.strictEqual(catList.data.length, 1, 'Category filter failed');
assert.strictEqual(catList.data[0].categoryId, 'cat-001');
console.log('✓ Test 4: Category scoping filter verified');

// Test 5: Sorting options
const sortSet = getAttributes({ sortBy: 'set_asc' });
assert.strictEqual(sortSet.data[0].attributeSetName, 'Circuit Color');
const sortVal = getAttributes({ sortBy: 'values_desc' });
assert.strictEqual(sortVal.data[0].values.length, 5); // Shirt Size has 5 values
console.log('✓ Test 5: Sorting options (set_asc, values_desc) verified');

// Test 6: Next ID generation
const next = getNextAttributeCode();
assert.strictEqual(next.nextAttributeCode, 4);
assert.strictEqual(next.nextId, '#ATTR-004');
console.log('✓ Test 6: Next code and displayId format (#ATTR-004) verified');

// Test 7: Attribute Creation
const created = createAttribute({
  attributeSetName: 'Battery Spec',
  attributeName: 'Capacity',
  values: ['AA', 'AAA', '18650'],
  categoryId: 'cat-002',
  isActive: true,
  frontView: true,
});
assert.strictEqual(created.displayId, '#ATTR-004');
assert.strictEqual(created.values.length, 3);
assert.strictEqual(created.values[0].value, 'AA');
assert.strictEqual(created.values[0].sortOrder, 1);
assert.strictEqual(store.length, 4);
console.log('✓ Test 7: Attribute creation with ordered values verified');

// Test 8: Attribute Update
const updated = updateAttribute(created.id, {
  attributeSetName: 'Rechargeable Battery Spec',
  values: ['AA', 'AAA', '18650', '21700'],
});
assert.strictEqual(updated.attributeSetName, 'Rechargeable Battery Spec');
assert.strictEqual(updated.values.length, 4);
console.log('✓ Test 8: Attribute update and value synchronization verified');

// Test 9: Toggle Status
const toggled = toggleAttributeStatus(created.id, 'isActive');
assert.strictEqual(toggled.isActive, false);
const toggledFront = toggleAttributeStatus(created.id, 'frontView');
assert.strictEqual(toggledFront.frontView, false);
console.log('✓ Test 9: Toggle isActive and frontView switches verified');

// Test 10: Delete Attribute
const deleted = deleteAttribute(created.id);
assert.strictEqual(deleted, true);
assert.strictEqual(store.length, 3);
console.log('✓ Test 10: Attribute deletion verified');

console.log('\n==================================================');
console.log('ALL PRODUCT ATTRIBUTE CRUD TESTS PASSED (10/10)!');
console.log('==================================================');
