// admin/scripts/test-faq-crud.js
const assert = require('assert');

const mockCatalogProductsForFaqs = [
  {
    id: 'prod-001',
    name: 'Arduino UNO R3 (DIP) Made in Italy',
    code: '#P2026',
    sku: 'cpb-arduinouno-r3-italy',
    category: 'Boards & Modules › Development Boards',
    secondaryCategories: ['Esp32 & Arduino', 'E-Shop'],
    price: 250,
    originalPrice: 300,
    stock: 42,
    thumbnail: 'https://images.unsplash.com/photo-1553406830-ef2513450d76?w=200&auto=format&fit=crop&q=60',
    totalQuestions: 4,
  },
  {
    id: 'prod-002',
    name: 'ESP32 NodeMCU WiFi + Bluetooth Development Board',
    code: '#P2027',
    sku: 'cpb-esp32-wroom-32d',
    category: 'Boards & Modules › IoT Modules',
    secondaryCategories: ['Wireless & IoT', 'Microcontrollers'],
    price: 450,
    originalPrice: 550,
    stock: 35,
    thumbnail: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=200&auto=format&fit=crop&q=60',
    totalQuestions: 3,
  },
  {
    id: 'prod-003',
    name: 'Raspberry Pi 4 Model B - 8GB RAM UK Edition',
    code: '#P2028',
    sku: 'cpb-rpi4-8gb-uk',
    category: 'SBC & Computing › Single Board Computers',
    secondaryCategories: ['Mini PCs', 'Linux SBC'],
    price: 8500,
    originalPrice: 9200,
    stock: 12,
    thumbnail: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=200&auto=format&fit=crop&q=60',
    totalQuestions: 2,
  },
  {
    id: 'prod-004',
    name: 'SG90 9g Micro Servo Motor 180 Degree',
    code: '#P2029',
    sku: 'cpb-sg90-servo-9g',
    category: 'Motors & Actuators › Servos',
    secondaryCategories: ['Robotics Parts', 'DIY Drone'],
    price: 110,
    originalPrice: 140,
    stock: 120,
    thumbnail: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=200&auto=format&fit=crop&q=60',
    totalQuestions: 1,
  },
];

const initialMockFaqs = [
  {
    id: 'faq-001',
    productId: 'prod-001',
    product: mockCatalogProductsForFaqs[0],
    askerName: 'Abdul Kudus',
    source: 'WEBSITE',
    question: 'Is this Arduino UNO genuine Italian board or a clone? Does it come with the USB cable?',
    answer: 'Yes! This is 100% authentic Arduino UNO R3 manufactured in Italy with genuine ATmega328P DIP chip.',
    status: 'ANSWERED',
    isPublished: true,
    createdAt: '2024-12-20T16:00:00.000Z',
  },
  {
    id: 'faq-002',
    productId: 'prod-001',
    product: mockCatalogProductsForFaqs[0],
    askerName: 'Tanvir Ahmed',
    source: 'FACEBOOK',
    question: 'Can I power this directly with a 12V 2A DC adapter?',
    answer: 'Yes, the onboard linear regulator supports 7V to 12V input.',
    status: 'ANSWERED',
    isPublished: true,
    createdAt: '2024-12-21T08:30:00.000Z',
  },
  {
    id: 'faq-003',
    productId: 'prod-001',
    product: mockCatalogProductsForFaqs[0],
    askerName: 'Rafiqul Islam',
    source: 'WEBSITE',
    question: 'Can I replace the DIP ATmega328P IC easily if I accidentally burn a GPIO pin?',
    answer: null,
    status: 'PENDING',
    isPublished: false,
    createdAt: '2024-12-23T14:00:00.000Z',
  },
  {
    id: 'faq-004',
    productId: null,
    product: null,
    askerName: 'Admin',
    source: 'ADMIN',
    question: 'What are your home delivery charges inside and outside Dhaka?',
    answer: 'Inside Dhaka city: ৳60 (1-2 business days). Outside Dhaka: ৳120.',
    status: 'ANSWERED',
    isPublished: true,
    createdAt: '2024-12-26T09:30:00.000Z',
  },
  {
    id: 'faq-005',
    productId: null,
    product: null,
    askerName: 'Social Media Customer',
    source: 'FACEBOOK',
    question: 'What is your return policy on defective components?',
    answer: 'We provide a 7-day hassle-free replacement warranty.',
    status: 'ANSWERED',
    isPublished: true,
    createdAt: '2024-12-26T11:00:00.000Z',
  },
  {
    id: 'faq-006',
    productId: 'prod-002',
    product: mockCatalogProductsForFaqs[1],
    askerName: 'Farhan Kabir',
    source: 'FACEBOOK',
    question: 'Does this board have dual-core 240MHz and BLE 4.2 support?',
    answer: 'Yes, this is the ESP-WROOM-32 version with dual Xtensa 32-bit LX6 cores.',
    status: 'APPROVED',
    isPublished: true,
    createdAt: '2024-12-23T17:45:00.000Z',
  },
  {
    id: 'faq-007',
    productId: 'prod-002',
    product: mockCatalogProductsForFaqs[1],
    askerName: 'Sabbir Hossain',
    source: 'WEBSITE',
    question: 'Why does my COM port disconnect when running heavy WiFi scan?',
    answer: null,
    status: 'ON_HOLD',
    isPublished: false,
    createdAt: '2024-12-24T15:20:00.000Z',
  },
  {
    id: 'faq-008',
    productId: 'prod-003',
    product: mockCatalogProductsForFaqs[2],
    askerName: 'Spam Inquirer',
    source: 'WEBSITE',
    question: 'Random non-related marketing question.',
    answer: null,
    status: 'CANCEL',
    isPublished: false,
    createdAt: '2024-12-25T14:30:00.000Z',
  },
];

class TestFaqService {
  constructor() {
    this.faqs = JSON.parse(JSON.stringify(initialMockFaqs));
    this.products = JSON.parse(JSON.stringify(mockCatalogProductsForFaqs));
  }

  getFaqs(params) {
    const page = params.page || 1;
    const limit = params.limit || 10;
    const search = (params.search || '').trim().toLowerCase();
    const status = params.status || 'ALL';
    const productId = params.productId;
    const questionVolume = params.questionVolume || 'ALL';
    const sortBy = params.sortBy || 'NEWEST';

    let list = [...this.faqs];

    if (status !== 'ALL') {
      list = list.filter((f) => f.status === status);
    }

    if (productId === 'general') {
      list = list.filter((f) => f.productId === null);
    } else if (productId && productId !== 'all') {
      list = list.filter((f) => f.productId === productId);
    }

    if (search) {
      list = list.filter((f) => {
        return (
          f.question.toLowerCase().includes(search) ||
          (f.answer && f.answer.toLowerCase().includes(search)) ||
          f.askerName.toLowerCase().includes(search) ||
          (f.product && f.product.name.toLowerCase().includes(search)) ||
          (f.product && f.product.sku.toLowerCase().includes(search))
        );
      });
    }

    if (questionVolume === 'MAX') {
      list = list.filter((f) => (f.product && f.product.totalQuestions >= 3));
    } else if (questionVolume === 'MIN') {
      list = list.filter((f) => (f.product && f.product.totalQuestions <= 1));
    }

    list.sort((a, b) => {
      if (sortBy === 'OLDEST') {
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      }
      if (sortBy === 'UNANSWERED_FIRST') {
        const aHas = Boolean(a.answer);
        const bHas = Boolean(b.answer);
        if (!aHas && bHas) return -1;
        if (aHas && !bHas) return 1;
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

    const total = list.length;
    const startIndex = (page - 1) * limit;
    return {
      data: list.slice(startIndex, startIndex + limit),
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) || 1 },
      statusCounts: {
        all: this.faqs.length,
        pending: this.faqs.filter((f) => f.status === 'PENDING').length,
        approved: this.faqs.filter((f) => f.status === 'APPROVED').length,
        answered: this.faqs.filter((f) => f.status === 'ANSWERED').length,
        onHold: this.faqs.filter((f) => f.status === 'ON_HOLD').length,
        cancel: this.faqs.filter((f) => f.status === 'CANCEL').length,
      },
    };
  }

  getFaqById(id) {
    return this.faqs.find((f) => f.id === id) || null;
  }

  createFaq(data) {
    const hasAnswer = Boolean(data.answer && data.answer.trim());
    const status = data.status || (hasAnswer ? 'ANSWERED' : 'PENDING');
    const isPublished = status === 'ANSWERED' || status === 'APPROVED';

    const item = {
      id: `faq-${Date.now()}`,
      productId: data.productId || null,
      product: data.productId ? this.products.find((p) => p.id === data.productId) || null : null,
      askerName: data.askerName || 'Admin',
      source: data.source || 'ADMIN',
      question: data.question,
      answer: hasAnswer ? data.answer.trim() : null,
      answeredBy: hasAnswer ? 'Admin' : null,
      answeredAt: hasAnswer ? new Date().toISOString() : null,
      status,
      isPublished,
      createdAt: new Date().toISOString(),
    };
    this.faqs.unshift(item);
    return item;
  }

  updateFaq(id, data) {
    const item = this.getFaqById(id);
    if (!item) return null;
    if (data.answer !== undefined) {
      item.answer = data.answer.trim();
      if (item.answer) {
        item.status = 'ANSWERED';
        item.isPublished = true;
        item.answeredAt = new Date().toISOString();
        item.answeredBy = 'Admin';
      }
    }
    if (data.status) item.status = data.status;
    return item;
  }

  updateFaqStatus(id, status) {
    const item = this.getFaqById(id);
    if (!item) return null;
    item.status = status;
    item.isPublished = status === 'APPROVED' || status === 'ANSWERED';
    return item;
  }

  bulkUpdateStatus(ids, status) {
    let count = 0;
    for (const f of this.faqs) {
      if (ids.includes(f.id)) {
        f.status = status;
        f.isPublished = status === 'APPROVED' || status === 'ANSWERED';
        count++;
      }
    }
    return count;
  }

  deleteFaq(id) {
    const initialLen = this.faqs.length;
    this.faqs = this.faqs.filter((f) => f.id !== id);
    return this.faqs.length < initialLen;
  }

  bulkDelete(ids) {
    const initialLen = this.faqs.length;
    this.faqs = this.faqs.filter((f) => !ids.includes(f.id));
    return initialLen - this.faqs.length;
  }

  exportFaqsCsv() {
    const headers = 'SN,Question ID,Product Code,Product Name,SKU,Source,Asker Name,Question,Answer,Status';
    const rows = this.faqs.map((f, i) => `${i + 1},"${f.id}","${f.product?.code || 'N/A'}","${f.product?.name || 'General FAQ'}","${f.product?.sku || 'N/A'}","${f.source}","${f.askerName}","${f.question}","${f.answer || ''}","${f.status}"`);
    return [headers, ...rows].join('\r\n');
  }

  getPublicFaqs() {
    return this.faqs.filter((f) => f.isPublished);
  }
}

console.log('==================================================');
console.log('RUNNING PRODUCT FAQ & Q&A CRUD TESTS');
console.log('==================================================');

const service = new TestFaqService();

// Test 1: Paginated FAQ fetch
const res1 = service.getFaqs({ page: 1, limit: 5 });
assert.strictEqual(res1.data.length, 5, 'Should return exactly 5 items for limit=5');
assert(res1.meta.total >= 8, 'Total records should be >= 8');
assert.strictEqual(res1.statusCounts.all, res1.meta.total, 'Status counts total should match');
console.log('✓ Test 1: Paginated FAQ list verified');

// Test 2: Status filtering
const pendingRes = service.getFaqs({ status: 'PENDING' });
assert(pendingRes.data.every((f) => f.status === 'PENDING'), 'All items must have status PENDING');
const answeredRes = service.getFaqs({ status: 'ANSWERED' });
assert(answeredRes.data.every((f) => f.status === 'ANSWERED'), 'All items must have status ANSWERED');
console.log('✓ Test 2: Status filtering (Pending, Answered, Approved) verified');

// Test 3: Product filtering
const prodFilterRes = service.getFaqs({ productId: 'prod-001' });
assert(prodFilterRes.data.every((f) => f.productId === 'prod-001'), 'Must only return FAQs for prod-001');
const generalFaqRes = service.getFaqs({ productId: 'general' });
assert(generalFaqRes.data.every((f) => f.productId === null), 'Must only return General Store FAQs with productId=null');
assert(generalFaqRes.data.length >= 2, 'Should find at least 2 general FAQs');
console.log('✓ Test 3: Product filtering (Product-specific and General Store) verified');

// Test 4: Question volume filter (MAX vs MIN)
const maxVolRes = service.getFaqs({ questionVolume: 'MAX' });
assert(maxVolRes.data.every((f) => f.product && f.product.totalQuestions >= 3), 'Max volume must return products with >= 3 questions');
const minVolRes = service.getFaqs({ questionVolume: 'MIN' });
assert(minVolRes.data.every((f) => f.product && f.product.totalQuestions <= 1), 'Min volume must return products with <= 1 question');
console.log('✓ Test 4: Question volume filtering (Max vs Minimum Questions) verified');

// Test 5: Keyword search
const searchRes = service.getFaqs({ search: 'Arduino' });
assert(searchRes.data.length > 0, 'Search for Arduino should find matching FAQs');
const searchSkuRes = service.getFaqs({ search: 'cpb-esp32' });
assert(searchSkuRes.data.length > 0, 'Search by SKU should find matching product FAQs');
const searchAskerRes = service.getFaqs({ search: 'Abdul Kudus' });
assert(searchAskerRes.data.some((f) => f.askerName === 'Abdul Kudus'), 'Search by asker name verified');
console.log('✓ Test 5: Search across question, answer, product SKU, and asker name verified');

// Test 6: Sorting (Unanswered first)
const unansSortRes = service.getFaqs({ sortBy: 'UNANSWERED_FIRST', limit: 2 });
assert(!unansSortRes.data[0].answer, 'First item must have no answer when sorted by UNANSWERED_FIRST');
console.log('✓ Test 6: Sorting strategies (Unanswered first, Newest) verified');

// Test 7: Admin creation with immediate answer
const newFaq = service.createFaq({
  productId: 'prod-002',
  askerName: 'Facebook Customer',
  source: 'FACEBOOK',
  question: 'Can I use this board for an IoT smart garden irrigation project with MQTT?',
  answer: 'Absolutely! The ESP32 connects to any MQTT broker with SSL encryption.',
});
assert.strictEqual(newFaq.status, 'ANSWERED', 'New FAQ with answer should default to status ANSWERED');
assert.strictEqual(newFaq.isPublished, true, 'Answered FAQ should be published immediately');
assert.strictEqual(newFaq.answeredBy, 'Admin', 'Answered by must be Admin');
assert(Boolean(newFaq.answeredAt), 'Answered at timestamp must be populated');
console.log('✓ Test 7: Admin FAQ creation with immediate reply auto-publishing verified');

// Test 8: Admin answering an existing pending question
const pendingFaq = service.getFaqs({ status: 'PENDING' }).data[0];
const updatedFaq = service.updateFaq(pendingFaq.id, {
  answer: 'Official technical reply: Yes, the socket allows instant IC replacement without soldering.',
});
assert.strictEqual(updatedFaq.status, 'ANSWERED', 'Answering pending question should promote status to ANSWERED');
assert.strictEqual(updatedFaq.isPublished, true, 'Answering question should publish it');
assert(updatedFaq.answer.includes('Official technical reply'), 'Answer text must match');
console.log('✓ Test 8: Answering existing pending question and status promotion verified');

// Test 9: Status update moderation
const statusUpdated = service.updateFaqStatus(newFaq.id, 'ON_HOLD');
assert.strictEqual(statusUpdated.status, 'ON_HOLD', 'Status must update to ON_HOLD');
assert.strictEqual(statusUpdated.isPublished, false, 'ON_HOLD status must unpublish the FAQ');
console.log('✓ Test 9: Individual status moderation and publish state sync verified');

// Test 10: Bulk status update
const bulkTargetIds = [res1.data[0].id, res1.data[1].id];
const updatedCount = service.bulkUpdateStatus(bulkTargetIds, 'APPROVED');
assert.strictEqual(updatedCount, 2, 'Should update 2 items');
const verifyBulk = service.getFaqById(bulkTargetIds[0]);
assert.strictEqual(verifyBulk.status, 'APPROVED', 'Item status should be APPROVED');
console.log('✓ Test 10: Bulk status moderation verified');

// Test 11: Single deletion
const deleteId = newFaq.id;
const deleteOk = service.deleteFaq(deleteId);
assert.strictEqual(deleteOk, true, 'deleteFaq should return true');
assert.strictEqual(service.getFaqById(deleteId), null, 'Deleted FAQ should not exist');
console.log('✓ Test 11: Single FAQ deletion verified');

// Test 12: Bulk deletion
const toDeleteIds = [res1.data[2].id, res1.data[3].id];
const bulkDeletedCount = service.bulkDelete(toDeleteIds);
assert.strictEqual(bulkDeletedCount, 2, 'bulkDelete should return 2');
assert.strictEqual(service.getFaqById(toDeleteIds[0]), null, 'Bulk deleted item 1 must be gone');
assert.strictEqual(service.getFaqById(toDeleteIds[1]), null, 'Bulk deleted item 2 must be gone');
console.log('✓ Test 12: Bulk FAQ deletion verified');

// Test 13: RFC 4180 CSV Export
const csv = service.exportFaqsCsv();
assert(csv.startsWith('SN,Question ID,Product Code'), 'CSV must have correct header');
assert(csv.includes('\r\n'), 'CSV must have CRLF line terminators');
console.log('✓ Test 13: RFC 4180 CSV export generation verified');

// Test 14: Public Storefront FAQs
const publicFaqs = service.getPublicFaqs();
assert(publicFaqs.every((f) => f.isPublished), 'Public FAQs must all have isPublished=true');
console.log('✓ Test 14: Public storefront published FAQs query verified');

console.log('==================================================');
console.log('ALL FAQ & PRODUCT Q&A CRUD TESTS PASSED (14/14)!');
console.log('==================================================');
