// admin/src/services/faqAdminService.ts
import {
  FaqItem,
  FaqFormData,
  FaqStatus,
  FaqStatusFilter,
  FaqSortOption,
  QuestionVolumeFilter,
  FaqListResponse,
  ProductSummary,
} from '@/components/faqs/types';
import { initialMockFaqs, mockCatalogProductsForFaqs } from '@/components/faqs/mockFaqs';
import { persistFaqsToDisk, syncFaqsFromDisk, buildFaqsCsv } from './faqPersistence';

class FaqAdminService {
  private faqs: FaqItem[];
  private products: ProductSummary[];

  constructor() {
    this.faqs = JSON.parse(JSON.stringify(initialMockFaqs));
    this.products = JSON.parse(JSON.stringify(mockCatalogProductsForFaqs));
    syncFaqsFromDisk(this.faqs, this.products);
    this.recalculateProductQuestionCounts();
  }

  private sync(): void { syncFaqsFromDisk(this.faqs, this.products); }
  private save(): void { persistFaqsToDisk(this.faqs, this.products); }

  public resetToMockData(): void {
    this.faqs = JSON.parse(JSON.stringify(initialMockFaqs));
    this.products = JSON.parse(JSON.stringify(mockCatalogProductsForFaqs));
    this.recalculateProductQuestionCounts();
    this.save();
  }

  private recalculateProductQuestionCounts(): void {
    const countsMap: Record<string, number> = {};
    for (const faq of this.faqs) {
      if (faq.productId) {
        countsMap[faq.productId] = (countsMap[faq.productId] || 0) + 1;
      }
    }
    for (const prod of this.products) {
      prod.totalQuestions = countsMap[prod.id] || 0;
    }
    for (const faq of this.faqs) {
      if (faq.productId && faq.product) {
        faq.product.totalQuestions = countsMap[faq.productId] || 0;
      }
    }
  }

  public getProductOptions(): ProductSummary[] {
    this.sync();
    return [...this.products];
  }

  public getFaqs(params: {
    page?: number;
    limit?: number;
    search?: string;
    status?: FaqStatusFilter;
    productId?: string;
    questionVolume?: QuestionVolumeFilter;
    sortBy?: FaqSortOption;
  }): FaqListResponse {
    this.sync();
    const page = Math.max(1, Number(params.page) || 1);
    const limit = Math.max(1, Number(params.limit) || 10);
    const search = (params.search || '').trim().toLowerCase();
    const status = params.status || 'ALL';
    const productId = params.productId || '';
    const questionVolume = params.questionVolume || 'ALL';
    const sortBy = params.sortBy || 'NEWEST';

    let list = [...this.faqs];

    // Status filter
    if (status !== 'ALL') {
      list = list.filter((item) => item.status === status);
    }

    // Product filter
    if (productId === 'general') {
      list = list.filter((item) => item.productId === null);
    } else if (productId && productId !== 'all') {
      list = list.filter((item) => item.productId === productId);
    }

    // Search filter across question, answer, askerName, product title, code, SKU
    if (search) {
      list = list.filter((item) => {
        const qMatch = item.question.toLowerCase().includes(search);
        const aMatch = item.answer?.toLowerCase().includes(search) || false;
        const askerMatch = item.askerName.toLowerCase().includes(search);
        const pTitleMatch = item.product?.name.toLowerCase().includes(search) || false;
        const pCodeMatch = item.product?.code.toLowerCase().includes(search) || false;
        const pSkuMatch = item.product?.sku.toLowerCase().includes(search) || false;
        return qMatch || aMatch || askerMatch || pTitleMatch || pCodeMatch || pSkuMatch;
      });
    }

    // Question volume filter
    if (questionVolume === 'MAX') {
      list = list.filter((item) => (item.product?.totalQuestions || 0) >= 3);
    } else if (questionVolume === 'MIN') {
      list = list.filter((item) => (item.product?.totalQuestions || 0) <= 1);
    }

    // Status counts computed on current subset
    const statusCounts = {
      all: this.faqs.length,
      pending: this.faqs.filter((f) => f.status === 'PENDING').length,
      approved: this.faqs.filter((f) => f.status === 'APPROVED').length,
      answered: this.faqs.filter((f) => f.status === 'ANSWERED').length,
      onHold: this.faqs.filter((f) => f.status === 'ON_HOLD').length,
      cancel: this.faqs.filter((f) => f.status === 'CANCEL').length,
    };

    // Sort
    list.sort((a, b) => {
      if (sortBy === 'OLDEST') {
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      }
      if (sortBy === 'UNANSWERED_FIRST') {
        const aHasAnswer = Boolean(a.answer && a.answer.trim());
        const bHasAnswer = Boolean(b.answer && b.answer.trim());
        if (!aHasAnswer && bHasAnswer) return -1;
        if (aHasAnswer && !bHasAnswer) return 1;
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      if (sortBy === 'MOST_QUESTIONS') {
        const aCount = a.product?.totalQuestions || 0;
        const bCount = b.product?.totalQuestions || 0;
        if (bCount !== aCount) return bCount - aCount;
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      // default: NEWEST
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

    const total = list.length;
    const totalPages = Math.ceil(total / limit) || 1;
    const startIndex = (page - 1) * limit;
    const paginated = list.slice(startIndex, startIndex + limit);

    return {
      data: paginated,
      meta: {
        total,
        page,
        limit,
        totalPages,
      },
      statusCounts,
    };
  }

  public getFaqById(id: string): FaqItem | null {
    this.sync();
    const item = this.faqs.find((f) => f.id === id);
    return item ? JSON.parse(JSON.stringify(item)) : null;
  }

  public createFaq(data: FaqFormData): FaqItem {
    this.sync();
    const now = new Date().toISOString();
    const id = `faq-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 6)}`;
    const targetProductId = data.productId ? data.productId : null;
    const product = targetProductId ? this.products.find((p) => p.id === targetProductId) || null : null;

    const hasAnswer = Boolean(data.answer && data.answer.trim());
    let status: FaqStatus = data.status || (hasAnswer ? 'ANSWERED' : 'PENDING');
    let isPublished = false;

    if (hasAnswer) {
      status = data.status || 'ANSWERED';
      isPublished = status === 'ANSWERED' || status === 'APPROVED';
    } else {
      isPublished = status === 'APPROVED';
    }

    const newFaq: FaqItem = {
      id,
      productId: targetProductId,
      product: product ? JSON.parse(JSON.stringify(product)) : null,
      askerName: data.askerName.trim() || 'Admin',
      askerAvatar: data.askerAvatar?.trim(),
      source: data.source || 'ADMIN',
      question: data.question.trim(),
      answer: hasAnswer ? data.answer!.trim() : null,
      answeredBy: hasAnswer ? 'Admin' : null,
      answeredAt: hasAnswer ? now : null,
      status,
      isPublished,
      createdAt: now,
      updatedAt: now,
    };

    this.faqs.unshift(newFaq);
    this.recalculateProductQuestionCounts();
    this.save();
    return JSON.parse(JSON.stringify(newFaq));
  }

  public updateFaq(id: string, data: Partial<FaqFormData>): FaqItem | null {
    this.sync();
    const index = this.faqs.findIndex((f) => f.id === id);
    if (index === -1) return null;

    const item = this.faqs[index];
    const now = new Date().toISOString();

    if (data.productId !== undefined) {
      item.productId = data.productId ? data.productId : null;
      item.product = item.productId ? this.products.find((p) => p.id === item.productId) || null : null;
    }

    if (data.askerName !== undefined) {
      item.askerName = data.askerName.trim();
    }
    if (data.askerAvatar !== undefined) {
      item.askerAvatar = data.askerAvatar.trim() || undefined;
    }
    if (data.source !== undefined) {
      item.source = data.source;
    }
    if (data.question !== undefined) {
      item.question = data.question.trim();
    }

    if (data.answer !== undefined) {
      const trimmedAnswer = data.answer.trim();
      if (trimmedAnswer) {
        item.answer = trimmedAnswer;
        item.answeredAt = item.answeredAt || now;
        item.answeredBy = item.answeredBy || 'Admin';
        if (item.status === 'PENDING') {
          item.status = 'ANSWERED';
        }
      } else {
        item.answer = null;
        item.answeredAt = null;
        item.answeredBy = null;
        if (item.status === 'ANSWERED') {
          item.status = 'PENDING';
        }
      }
    }

    if (data.status !== undefined) {
      item.status = data.status;
    }

    item.isPublished = item.status === 'APPROVED' || item.status === 'ANSWERED';
    item.updatedAt = now;

    this.recalculateProductQuestionCounts();
    this.save();
    return JSON.parse(JSON.stringify(item));
  }

  public updateFaqStatus(id: string, status: FaqStatus): FaqItem | null {
    this.sync();
    const item = this.faqs.find((f) => f.id === id);
    if (!item) return null;

    item.status = status;
    item.isPublished = status === 'APPROVED' || status === 'ANSWERED';
    item.updatedAt = new Date().toISOString();
    this.save();
    return JSON.parse(JSON.stringify(item));
  }

  public bulkUpdateStatus(ids: string[], status: FaqStatus): number {
    this.sync();
    let count = 0;
    const now = new Date().toISOString();
    for (const item of this.faqs) {
      if (ids.includes(item.id)) {
        item.status = status;
        item.isPublished = status === 'APPROVED' || status === 'ANSWERED';
        item.updatedAt = now;
        count++;
      }
    }
    if (count > 0) this.save();
    return count;
  }

  public deleteFaq(id: string): boolean {
    this.sync();
    const initialLen = this.faqs.length;
    this.faqs = this.faqs.filter((f) => f.id !== id);
    const deleted = this.faqs.length < initialLen;
    if (deleted) {
      this.recalculateProductQuestionCounts();
      this.save();
    }
    return deleted;
  }

  public bulkDelete(ids: string[]): number {
    this.sync();
    const initialLen = this.faqs.length;
    this.faqs = this.faqs.filter((f) => !ids.includes(f.id));
    const deletedCount = initialLen - this.faqs.length;
    if (deletedCount > 0) {
      this.recalculateProductQuestionCounts();
      this.save();
    }
    return deletedCount;
  }

  public exportFaqsCsv(params: {
    search?: string;
    status?: FaqStatusFilter;
    productId?: string;
    questionVolume?: QuestionVolumeFilter;
    sortBy?: FaqSortOption;
  }): string {
    const result = this.getFaqs({ ...params, page: 1, limit: 10000 });
    return buildFaqsCsv(result.data);
  }

  private matchesProductHint(f: FaqItem, productId?: string, productSlug?: string, productName?: string): boolean {
    if (productId && f.productId === productId) return true;
    const hay = `${f.product?.id || ''} ${f.product?.name || ''} ${f.product?.sku || ''}`.toLowerCase();
    const hint = (productSlug || productName || '').toLowerCase().replace(/-/g, ' ');
    const tokens = hint.split(/\s+/).filter((t) => t.length >= 3);
    return tokens.length > 0 && tokens.some((t) => hay.includes(t));
  }

  public createPublicFaq(input: { productId?: string; productSlug?: string; productName?: string; askerName?: string; question: string }): FaqItem {
    this.sync();
    const matchedProd = this.products.find((p) =>
      (input.productId && p.id === input.productId) ||
      this.matchesProductHint({ product: p } as FaqItem, input.productId, input.productSlug, input.productName)
    );
    return this.createFaq({
      productId: matchedProd ? matchedProd.id : null,
      askerName: input.askerName?.trim() || 'Storefront Customer',
      source: 'WEBSITE',
      question: input.question.trim(),
      status: 'PENDING',
    });
  }

  public getPublicFaqs(params: {
    page?: number;
    limit?: number;
    productId?: string;
    productSlug?: string;
    productName?: string;
  }): { data: FaqItem[]; meta: { total: number; page: number; limit: number; totalPages: number } } {
    this.sync();
    const page = Math.max(1, Number(params.page) || 1);
    const limit = Math.max(1, Number(params.limit) || 10);
    const { productId, productSlug, productName } = params;

    let list = this.faqs.filter((f) => f.isPublished);
    if (productId || productSlug || productName) {
      const matched = list.filter((f) => this.matchesProductHint(f, productId, productSlug, productName));
      list = matched;
    }

    const total = list.length;
    const totalPages = Math.ceil(total / limit) || 1;
    const startIndex = (page - 1) * limit;
    return { data: list.slice(startIndex, startIndex + limit), meta: { total, page, limit, totalPages } };
  }
}

export const faqAdminService = new FaqAdminService();
export default faqAdminService;
