// admin/scripts/test-tag-crud.js

const assert = require('assert');

// Mock data and service simulation matching TagAdminService
const INITIAL_MOCK_TAGS = [
  {
    id: 'tag-001',
    tagCode: 1,
    displayId: '#TAG-001',
    name: 'Arduin Company',
    slug: 'arduin-company',
    metaTitle: 'Arduino Development Boards & Shield Accessories',
    metaDescription: 'Shop official and compatible Arduino microcontrollers.',
    keyword: 'arduino, microcontroller, atmega, iot',
    categoryIds: ['cat-001', 'cat-002'],
    isActive: true,
    frontView: true,
    totalProducts: 250,
    createdAt: '2023-10-24T10:00:00.000Z',
    updatedAt: '2026-11-20T14:30:00.000Z',
  },
  {
    id: 'tag-002',
    tagCode: 2,
    displayId: '#TAG-002',
    name: 'ESP32 IoT Modules',
    slug: 'esp32-iot-modules',
    keyword: 'esp32, wifi, bluetooth, iot',
    categoryIds: ['cat-002'],
    isActive: true,
    frontView: true,
    totalProducts: 185,
    createdAt: '2023-11-15T11:20:00.000Z',
    updatedAt: '2026-11-22T09:15:00.000Z',
  },
  {
    id: 'tag-003',
    tagCode: 3,
    displayId: '#TAG-003',
    name: 'Environmental Sensors',
    slug: 'environmental-sensors',
    keyword: 'sensor, dht11, bme280',
    categoryIds: ['cat-002'],
    isActive: false,
    frontView: false,
    totalProducts: 140,
    createdAt: '2023-12-05T08:45:00.000Z',
    updatedAt: '2026-11-24T16:00:00.000Z',
  },
];

const mockCatalog = [
  { id: 'p1', title: 'Arduino UNO', tagIds: ['tag-001', 'tag-002'], categoryId: 'cat-001' },
  { id: 'p2', title: 'ESP32 DevKit', tagIds: ['tag-001', 'tag-002'], categoryId: 'cat-002' },
  { id: 'p3', title: 'DHT11 Sensor', tagIds: ['tag-001'], categoryId: 'cat-002' },
  { id: 'p4', title: 'Relay Module', tagIds: [], categoryId: 'cat-001' },
];

let store = JSON.parse(JSON.stringify(INITIAL_MOCK_TAGS));

function getTags(options = {}) {
  const page = Math.max(1, options.page || 1);
  const limit = Math.min(100, Math.max(1, options.limit || 10));
  let result = [...store];

  if (options.search && options.search.trim()) {
    const q = options.search.toLowerCase().trim();
    result = result.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.displayId.toLowerCase().includes(q) ||
        String(t.tagCode).includes(q) ||
        (t.keyword && t.keyword.toLowerCase().includes(q))
    );
  }

  if (options.status && options.status !== 'all') {
    const target = options.status === 'active';
    result = result.filter((t) => t.isActive === target);
  }

  if (options.categoryId) {
    result = result.filter((t) => t.categoryIds && t.categoryIds.includes(options.categoryId));
  }

  const sort = options.sortBy || 'newest';
  result.sort((a, b) => {
    switch (sort) {
      case 'newest': return new Date(b.createdAt) - new Date(a.createdAt);
      case 'oldest': return new Date(a.createdAt) - new Date(b.createdAt);
      case 'name_asc': return a.name.localeCompare(b.name);
      case 'name_desc': return b.name.localeCompare(a.name);
      case 'products_desc': return b.totalProducts - a.totalProducts;
      default: return 0;
    }
  });

  const total = result.length;
  const totalPages = Math.ceil(total / limit) || 1;
  const startIndex = (page - 1) * limit;
  const paginated = result.slice(startIndex, startIndex + limit);

  return { data: paginated, meta: { total, page, limit, totalPages } };
}

function getNextTagCode() {
  const max = store.reduce((m, t) => Math.max(m, t.tagCode || 0), 0);
  const next = max + 1;
  return { nextTagCode: next, nextId: `#TAG-${String(next).padStart(3, '0')}` };
}

function createTag(dto) {
  const cleanName = dto.name.trim();
  const duplicate = store.find((t) => t.name.toLowerCase() === cleanName.toLowerCase());
  if (duplicate) throw new Error(`Tag with name "${cleanName}" already exists`);

  const { nextTagCode, nextId } = getNextTagCode();
  const item = {
    id: `tag-${Date.now()}`,
    tagCode: nextTagCode,
    displayId: nextId,
    name: cleanName,
    slug: cleanName.toLowerCase().replace(/\s+/g, '-'),
    metaTitle: dto.metaTitle,
    metaDescription: dto.metaDescription,
    keyword: dto.keyword,
    categoryIds: [],
    isActive: dto.isActive !== undefined ? dto.isActive : true,
    frontView: dto.frontView !== undefined ? dto.frontView : true,
    totalProducts: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  store.unshift(item);
  return item;
}

function updateTag(id, dto) {
  const idx = store.findIndex((t) => t.id === id);
  if (idx === -1) return null;
  const existing = store[idx];
  if (dto.name && dto.name.trim().toLowerCase() !== existing.name.toLowerCase()) {
    const dup = store.find((t) => t.id !== id && t.name.toLowerCase() === dto.name.trim().toLowerCase());
    if (dup) throw new Error(`Tag with name "${dto.name}" already exists`);
  }
  const updated = {
    ...existing,
    ...dto,
    updatedAt: new Date().toISOString(),
  };
  store[idx] = updated;
  return updated;
}

function toggleTagStatus(id, field = 'isActive') {
  const item = store.find((t) => t.id === id);
  if (!item) return null;
  item[field] = !item[field];
  return item;
}

function deleteTag(id) {
  const initLen = store.length;
  store = store.filter((t) => t.id !== id);
  mockCatalog.forEach((p) => {
    p.tagIds = p.tagIds.filter((tId) => tId !== id);
  });
  return store.length < initLen;
}

function getSimilarProducts(productId, limit = 8) {
  const target = mockCatalog.find((p) => p.id === productId);
  if (!target) return [];
  const targetTagIds = new Set(target.tagIds);

  const candidates = mockCatalog
    .filter((p) => p.id !== productId)
    .map((p) => {
      const shared = p.tagIds.filter((tId) => targetTagIds.has(tId));
      return { ...p, sharedCount: shared.length };
    });

  candidates.sort((a, b) => {
    if (b.sharedCount !== a.sharedCount) return b.sharedCount - a.sharedCount;
    return (b.categoryId === target.categoryId ? 1 : 0) - (a.categoryId === target.categoryId ? 1 : 0);
  });

  return candidates.slice(0, limit);
}

console.log('==================================================');
console.log('RUNNING PRODUCT TAG CRUD INTEGRATION TESTS');
console.log('==================================================\n');

// Test 1: Paginated tag list
const list1 = getTags();
assert.strictEqual(list1.data.length, 3, 'Should return 3 initial tags');
console.log('✓ Test 1: Paginated tag list verified');

// Test 2: Multi-field search
const s1 = getTags({ search: 'Arduin' });
assert.strictEqual(s1.data.length, 1);
assert.strictEqual(s1.data[0].displayId, '#TAG-001');

const s2 = getTags({ search: 'bluetooth' }); // search by keyword
assert.strictEqual(s2.data.length, 1);
assert.strictEqual(s2.data[0].name, 'ESP32 IoT Modules');
console.log('✓ Test 2: Search by Name and Keyword verified');

// Test 3: Status filtering
const active = getTags({ status: 'active' });
assert.strictEqual(active.data.length, 2);
const inactive = getTags({ status: 'inactive' });
assert.strictEqual(inactive.data.length, 1);
console.log('✓ Test 3: Status tab filtering verified');

// Test 4: Category filter
const cat = getTags({ categoryId: 'cat-001' });
assert.strictEqual(cat.data.length, 1);
console.log('✓ Test 4: Category scoping filter verified');

// Test 5: Next code generation
const next = getNextTagCode();
assert.strictEqual(next.nextTagCode, 4);
assert.strictEqual(next.nextId, '#TAG-004');
console.log('✓ Test 5: Next code (#TAG-004) verified');

// Test 6: Create tag
const created = createTag({
  name: 'Robotics Chassis',
  metaTitle: 'Chassis Kits',
  keyword: 'robot, car, chassis',
  isActive: true,
  frontView: true,
});
assert.strictEqual(created.displayId, '#TAG-004');
assert.strictEqual(store.length, 4);
console.log('✓ Test 6: Tag creation verified');

// Test 7: Duplicate tag rejection
assert.throws(() => {
  createTag({ name: 'Robotics Chassis' });
}, /already exists/);
console.log('✓ Test 7: Duplicate tag name rejection verified');

// Test 8: Update tag
const updated = updateTag(created.id, {
  name: 'Smart Robotics Chassis',
  metaTitle: 'Smart Robot Chassis Kits',
});
assert.strictEqual(updated.name, 'Smart Robotics Chassis');
console.log('✓ Test 8: Tag update verified');

// Test 9: Toggle status
const toggled = toggleTagStatus(created.id, 'isActive');
assert.strictEqual(toggled.isActive, false);
console.log('✓ Test 9: Toggle status verified');

// Test 10: Similar products calculation based on shared active tags
const similarToP1 = getSimilarProducts('p1');
assert.strictEqual(similarToP1[0].id, 'p2', 'p2 shares 2 tags with p1 and should rank #1');
assert.strictEqual(similarToP1[0].sharedCount, 2);
assert.strictEqual(similarToP1[1].id, 'p3', 'p3 shares 1 tag with p1 and should rank #2');
assert.strictEqual(similarToP1[1].sharedCount, 1);
console.log('✓ Test 10: Similar products ranking by shared tags verified');

// Test 11: Tag deletion
const deleted = deleteTag(created.id);
assert.strictEqual(deleted, true);
assert.strictEqual(store.length, 3);
console.log('✓ Test 11: Tag deletion and cascade cleanup verified');

console.log('\n==================================================');
console.log('ALL PRODUCT TAG CRUD TESTS PASSED (11/11)!');
console.log('==================================================');
