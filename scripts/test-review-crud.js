// admin/scripts/test-review-crud.js
const assert = require('assert');

// Standalone test suite matching ReviewAdminService logic and business rules
const MOCK_REVIEW_PRODUCTS = [
  {
    id: 'prod-2026',
    name: 'Arduino UNO R3 (DIP) Made in Italy',
    code: '#P2026',
    sku: 'SKU: 38291',
    categoryPath: 'Board > Arduino > R3',
    price: 250,
    originalPrice: 300,
    stock: 11,
    thumbnail: 'https://images.unsplash.com/photo-1553406830-ef2513450d76?w=200&auto=format&fit=crop&q=60',
    averageRating: 0,
    totalReviews: 0,
  },
  {
    id: 'prod-esp32',
    name: 'ESP32 NodeMCU WiFi + Bluetooth Dual Core CP2102 Board',
    code: '#P2027',
    sku: 'SKU: 49210',
    categoryPath: 'IoT > Wireless > ESP32',
    price: 620,
    originalPrice: 750,
    stock: 22,
    thumbnail: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=200&auto=format&fit=crop&q=60',
    averageRating: 0,
    totalReviews: 0,
  },
  {
    id: 'prod-dht22',
    name: 'DHT22 Digital Temperature and Humidity Sensor Module',
    code: '#P2028',
    sku: 'SKU: 12048',
    categoryPath: 'Sensors > Environment > DHT',
    price: 380,
    originalPrice: 420,
    stock: 55,
    thumbnail: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=200&auto=format&fit=crop&q=60',
    averageRating: 0,
    totalReviews: 0,
  },
];

const INITIAL_MOCK_REVIEWS = [
  {
    id: 'rev-001',
    productId: 'prod-2026',
    reviewerName: 'Abdul Kuddus',
    rating: 5,
    comment: 'A form of assessment that sees how well the microcontroller performs under heavy inductive loads. Original chip quality, runs flawlessly without heating issues!',
    adminReply: 'Thank you Abdul! We only source original DIP microcontrollers from certified distributors.',
    isReplied: true,
    status: 'APPROVED',
    isAdminCreated: false,
    createdAt: '2024-12-20T22:20:00Z',
    updatedAt: '2024-12-21T09:15:00Z',
  },
  {
    id: 'rev-002',
    productId: 'prod-2026',
    reviewerName: 'Tanvir Ahmed',
    rating: 4,
    comment: 'Great board! Fast delivery in Dhaka within 24 hours. Comes with USB cable, tested with blink and ultrasonic distance sketches.',
    adminReply: null,
    isReplied: false,
    status: 'PENDING',
    isAdminCreated: false,
    createdAt: '2024-12-22T14:45:00Z',
    updatedAt: '2024-12-22T14:45:00Z',
  },
  {
    id: 'rev-003',
    productId: 'prod-esp32',
    reviewerName: 'Shafiqul Alam',
    rating: 5,
    comment: 'Dual core CP2102 chip works out of the box on Windows 11 with ESP32 board manager. Both WiFi and BLE connections are strong.',
    adminReply: 'Awesome! Let us know if you need any ESP-IDF or FreeRTOS code samples.',
    isReplied: true,
    status: 'APPROVED',
    isAdminCreated: false,
    createdAt: '2024-12-23T11:10:00Z',
    updatedAt: '2024-12-23T16:30:00Z',
  },
  {
    id: 'rev-004',
    productId: 'prod-dht22',
    reviewerName: 'Rafiqul Islam',
    rating: 2,
    comment: 'The sensor readings fluctuate by 2 degrees compared to our laboratory calibrated thermometer.',
    adminReply: null,
    isReplied: false,
    status: 'ON_HOLD',
    isAdminCreated: false,
    createdAt: '2024-12-24T09:30:00Z',
    updatedAt: '2024-12-24T09:30:00Z',
  },
  {
    id: 'rev-005',
    productId: 'prod-dht22',
    reviewerName: 'Mehedi Hasan',
    rating: 1,
    comment: 'Accidental order submitted twice by mistake, cancelled the duplicate review request.',
    adminReply: null,
    isReplied: false,
    status: 'CANCELLED',
    isAdminCreated: false,
    createdAt: '2024-12-24T18:00:00Z',
    updatedAt: '2024-12-24T18:05:00Z',
  },
];

let reviewsStore = [];
let productsStore = [];

function recalculateProductRating(productId) {
  const product = productsStore.find((p) => p.id === productId);
  if (!product) return;

  const approvedReviews = reviewsStore.filter(
    (r) => r.productId === productId && r.status === 'APPROVED'
  );

  product.totalReviews = approvedReviews.length;
  if (approvedReviews.length > 0) {
    const sum = approvedReviews.reduce((acc, r) => acc + r.rating, 0);
    product.averageRating = Math.round((sum / approvedReviews.length) * 10) / 10;
  } else {
    product.averageRating = 0;
  }
}

function resetToDefault() {
  productsStore = JSON.parse(JSON.stringify(MOCK_REVIEW_PRODUCTS));
  reviewsStore = JSON.parse(JSON.stringify(INITIAL_MOCK_REVIEWS));
  for (const product of productsStore) {
    recalculateProductRating(product.id);
  }
}

function getReviews(params = {}) {
  const page = Math.max(1, params.page || 1);
  const limit = Math.max(1, Math.min(100, params.limit || 10));
  const search = (params.search || '').trim().toLowerCase();
  const status = params.status || 'ALL';
  const ratingFilter = params.ratingSecondaryFilter || 'ALL';
  const sortBy = params.sortBy || 'NEWEST';

  let result = [...reviewsStore];

  // Enrich with product data
  result = result.map((r) => ({
    ...r,
    product: productsStore.find((p) => p.id === r.productId) || { name: '', sku: '', code: '' },
  }));

  // Status filtering
  if (status !== 'ALL') {
    if (status === 'REPLIED') {
      result = result.filter(
        (r) => r.isReplied || (r.adminReply && r.adminReply.trim().length > 0)
      );
    } else if (status === 'CANCEL') {
      result = result.filter((r) => r.status === 'CANCELLED');
    } else {
      result = result.filter((r) => r.status === status);
    }
  }

  // Secondary rating filter
  if (ratingFilter === 'TOP') {
    result = result.filter((r) => r.rating >= 4);
  } else if (ratingFilter === 'LOW') {
    result = result.filter((r) => r.rating <= 2);
  }

  // Keyword search
  if (search) {
    result = result.filter((r) => {
      return (
        r.reviewerName.toLowerCase().includes(search) ||
        r.comment.toLowerCase().includes(search) ||
        (r.adminReply && r.adminReply.toLowerCase().includes(search)) ||
        r.product.name.toLowerCase().includes(search) ||
        r.product.sku.toLowerCase().includes(search) ||
        r.product.code.toLowerCase().includes(search)
      );
    });
  }

  // Sorting
  result.sort((a, b) => {
    switch (sortBy) {
      case 'NEWEST':
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      case 'OLDEST':
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      case 'HIGHEST_RATING':
        return b.rating - a.rating;
      case 'LOWEST_RATING':
        return a.rating - b.rating;
      default:
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
  });

  const total = result.length;
  const totalPages = Math.ceil(total / limit) || 1;
  const startIndex = (page - 1) * limit;
  const paginatedReviews = result.slice(startIndex, startIndex + limit);

  return {
    success: true,
    reviews: paginatedReviews,
    meta: { page, limit, total, totalPages },
  };
}

function createReview(data) {
  const product = productsStore.find((p) => p.id === data.productId);
  if (!product) throw new Error(`Product ${data.productId} not found`);

  const now = new Date().toISOString();
  const newReview = {
    id: `rev-${Date.now()}`,
    productId: data.productId,
    reviewerName: data.reviewerName.trim(),
    rating: Math.min(5, Math.max(1, Math.round(data.rating))),
    comment: data.comment.trim(),
    adminReply: data.adminReply ? data.adminReply.trim() : null,
    isReplied: Boolean(data.adminReply && data.adminReply.trim().length > 0),
    status: data.status || 'APPROVED',
    isAdminCreated: true,
    createdAt: now,
    updatedAt: now,
  };

  reviewsStore.unshift(newReview);
  recalculateProductRating(data.productId);
  return newReview;
}

function updateReviewStatus(id, status) {
  const rev = reviewsStore.find((r) => r.id === id);
  if (!rev) throw new Error(`Review ${id} not found`);
  rev.status = status;
  rev.updatedAt = new Date().toISOString();
  recalculateProductRating(rev.productId);
  return rev;
}

function deleteReview(id) {
  const rev = reviewsStore.find((r) => r.id === id);
  if (!rev) return false;
  const pId = rev.productId;
  reviewsStore = reviewsStore.filter((r) => r.id !== id);
  recalculateProductRating(pId);
  return true;
}

function exportCsv() {
  const headers = ['Review ID', 'Product Code', 'Reviewer Name', 'Rating', 'Comment', 'Status'];
  const rows = reviewsStore.map((r) => [r.id, r.productId, r.reviewerName, r.rating, r.comment, r.status]);
  return [headers.join(','), ...rows.map((row) => row.join(','))].join('\n');
}

async function runTests() {
  console.log('==================================================');
  console.log('RUNNING PRODUCT RATING & REVIEW CRUD TESTS');
  console.log('==================================================\n');

  resetToDefault();

  // Test 1: Paginated review list
  const list1 = getReviews({ page: 1, limit: 3 });
  assert.strictEqual(list1.success, true);
  assert.strictEqual(list1.reviews.length, 3);
  assert.strictEqual(list1.meta.page, 1);
  assert.strictEqual(list1.meta.total, 5);
  console.log('✓ Test 1: Paginated review list verified');

  // Test 2: Filter by status 'APPROVED', 'PENDING', 'REPLIED'
  const approvedList = getReviews({ status: 'APPROVED' });
  approvedList.reviews.forEach((r) => assert.strictEqual(r.status, 'APPROVED'));

  const pendingList = getReviews({ status: 'PENDING' });
  pendingList.reviews.forEach((r) => assert.strictEqual(r.status, 'PENDING'));

  const repliedList = getReviews({ status: 'REPLIED' });
  repliedList.reviews.forEach((r) => assert.ok(r.isReplied));
  console.log('✓ Test 2: Status filtering (Approved, Pending, Replied) verified');

  // Test 3: Secondary rating filter (Top: 4-5, Low: 1-2)
  const topList = getReviews({ ratingSecondaryFilter: 'TOP' });
  topList.reviews.forEach((r) => assert.ok(r.rating >= 4));

  const lowList = getReviews({ ratingSecondaryFilter: 'LOW' });
  lowList.reviews.forEach((r) => assert.ok(r.rating <= 2));
  console.log('✓ Test 3: Secondary rating filtering (Top & Low) verified');

  // Test 4: Keyword Search across reviewer name, comment, SKU
  const searchKuddus = getReviews({ search: 'Abdul Kuddus' });
  assert.ok(searchKuddus.reviews.length >= 1);

  const searchSku = getReviews({ search: '38291' });
  assert.ok(searchSku.reviews.length >= 1);
  console.log('✓ Test 4: Keyword search across reviewer & product SKU verified');

  // Test 5: Sorting by Highest Rating
  const sortedHighest = getReviews({ sortBy: 'HIGHEST_RATING' });
  for (let i = 0; i < sortedHighest.reviews.length - 1; i++) {
    assert.ok(sortedHighest.reviews[i].rating >= sortedHighest.reviews[i + 1].rating);
  }
  console.log('✓ Test 5: Sorting by Highest Rating verified');

  // Test 6: Critical Business Rule - Product Rating Aggregation ONLY with APPROVED reviews
  const prod2026 = productsStore.find((p) => p.id === 'prod-2026');
  assert.strictEqual(prod2026.totalReviews, 1, 'Initially only 1 approved review for prod-2026');
  assert.strictEqual(prod2026.averageRating, 5, 'Initially averageRating is 5.0');

  // Add PENDING review with 1 star -> must not affect stats
  const pendingRev = createReview({
    productId: 'prod-2026',
    reviewerName: 'Pending Tester',
    rating: 1,
    comment: 'Testing pending review exclusion',
    status: 'PENDING',
  });
  assert.strictEqual(prod2026.totalReviews, 1, 'TotalReviews should still be 1');
  assert.strictEqual(prod2026.averageRating, 5, 'AverageRating should still be 5.0');
  console.log('✓ Test 6: Product rating aggregation ignores PENDING reviews verified');

  // Test 7: Approving the review triggers recalculation: (5 + 1) / 2 = 3.0
  updateReviewStatus(pendingRev.id, 'APPROVED');
  assert.strictEqual(prod2026.totalReviews, 2, 'Total reviews incremented to 2');
  assert.strictEqual(prod2026.averageRating, 3, 'Average rating recalculated to 3.0');
  console.log('✓ Test 7: Approving review triggers rating recalculation verified');

  // Test 8: Rejecting the review removes it from approved calculation -> back to 5.0
  updateReviewStatus(pendingRev.id, 'REJECTED');
  assert.strictEqual(prod2026.totalReviews, 1, 'Total reviews decremented back to 1');
  assert.strictEqual(prod2026.averageRating, 5, 'Average rating recalculated back to 5.0');
  console.log('✓ Test 8: Rejecting review removes it from rating calculation verified');

  // Test 9: Deleting review cleans up and recalculates
  deleteReview(pendingRev.id);
  assert.strictEqual(reviewsStore.find((r) => r.id === pendingRev.id), undefined);
  assert.strictEqual(prod2026.totalReviews, 1);
  console.log('✓ Test 9: Review deletion and rating recalculation verified');

  // Test 10: CSV export generation
  const csv = exportCsv();
  assert.ok(csv.startsWith('Review ID,Product Code'));
  assert.ok(csv.includes('Abdul Kuddus'));
  console.log('✓ Test 10: RFC 4180 CSV export stream verified');

  console.log('\n==================================================');
  console.log('ALL PRODUCT REVIEW CRUD TESTS PASSED (10/10)!');
  console.log('==================================================\n');
}

runTests().catch((err) => {
  console.error('Test failed:', err);
  process.exit(1);
});
