import {
  CouponRecord,
  CouponFormData,
  CouponEvaluationRequest,
  CouponEvaluationResult,
} from '../components/coupon/types';
import {
  INITIAL_COUPONS,
  syncCouponsFromDisk,
  persistCouponsToDisk,
} from './couponPersistence';

let couponsStore: CouponRecord[] = [...INITIAL_COUPONS];
// Track redemptions per coupon per user
const couponUsagesStore: Record<string, string[]> = {
  'cpn-001': ['cust-001', 'cust-002', 'cust-003'],
  'cpn-002': ['cust-001'],
};

export class CouponAdminService {
  static getAllCoupons(search?: string): CouponRecord[] {
    syncCouponsFromDisk(couponsStore, couponUsagesStore);
    let result = [...couponsStore];
    if (search?.trim()) {
      const q = search.toLowerCase().trim();
      result = result.filter(
        (c) =>
          c.code.toLowerCase().includes(q) ||
          c.displayName.toLowerCase().includes(q)
      );
    }
    return result;
  }

  static getCouponById(id: string): CouponRecord | null {
    syncCouponsFromDisk(couponsStore, couponUsagesStore);
    return couponsStore.find((c) => c.id === id) || null;
  }

  static getCouponByCode(code: string): CouponRecord | null {
    syncCouponsFromDisk(couponsStore, couponUsagesStore);
    const normalized = code.trim().toUpperCase().replace(/^#/, '');
    return couponsStore.find((c) => c.code.toUpperCase() === normalized) || null;
  }

  static createCoupon(data: CouponFormData): CouponRecord {
    syncCouponsFromDisk(couponsStore, couponUsagesStore);
    // 1. Enforce code validation
    const code = (data.code || '').trim().toUpperCase().replace(/\s+/g, '');
    if (!code) {
      throw new Error('Coupon code is required.');
    }

    if (couponsStore.some((c) => c.code === code)) {
      const err = new Error(`Coupon with code "${code}" already exists.`);
      (err as unknown as { status: number }).status = 409;
      throw err;
    }

    // 2. Enforce display name
    const displayName = (data.displayName || '').trim();
    if (!displayName) {
      throw new Error('Display name is required.');
    }

    // 3. Enforce offerType & discountValue
    if (data.offerType !== 'PERCENTAGE' && data.offerType !== 'FIXED_AMOUNT') {
      throw new Error('Offer type must be PERCENTAGE or FIXED_AMOUNT.');
    }

    const discountVal = Number(data.discountValue);
    if (isNaN(discountVal) || discountVal <= 0) {
      throw new Error('Discount value must be a positive number greater than 0.');
    }

    if (data.offerType === 'PERCENTAGE' && discountVal > 100) {
      throw new Error('Percentage discount cannot exceed 100%.');
    }

    // 4. Validate dates
    if (data.startDate && data.endDate) {
      const start = new Date(data.startDate).getTime();
      const end = new Date(data.endDate).getTime();
      if (end < start) {
        throw new Error('End date must be greater than or equal to start date.');
      }
    }

    // 5. Validate spends
    const minSpend = data.minSpend !== '' && data.minSpend !== undefined ? Number(data.minSpend) : null;
    const maxSpend = data.maxSpend !== '' && data.maxSpend !== undefined ? Number(data.maxSpend) : null;
    if (minSpend !== null && maxSpend !== null && maxSpend < minSpend) {
      throw new Error('Maximum spend must be greater than or equal to minimum spend.');
    }

    // 6. Validate product control overlaps
    const includedProd = data.includedProductIds || [];
    const excludedProd = data.excludedProductIds || [];
    const prodOverlap = includedProd.filter((id) => excludedProd.includes(id));
    if (prodOverlap.length > 0) {
      throw new Error('A product cannot be simultaneously included and excluded.');
    }

    const includedCat = data.includedCategoryIds || [];
    const excludedCat = data.excludedCategoryIds || [];
    const catOverlap = includedCat.filter((id) => excludedCat.includes(id));
    if (catOverlap.length > 0) {
      throw new Error('A category cannot be simultaneously included and excluded.');
    }

    const totalCoupons = data.totalCoupons !== '' && data.totalCoupons !== undefined ? Number(data.totalCoupons) : null;
    const perCustomerLimit = data.perCustomerLimit !== '' && data.perCustomerLimit !== undefined ? Number(data.perCustomerLimit) : null;

    const newCoupon: CouponRecord = {
      id: `cpn-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      code,
      displayName,
      offerType: data.offerType,
      discountValue: discountVal,
      startDate: data.startDate ? new Date(data.startDate).toISOString() : null,
      endDate: data.endDate ? new Date(data.endDate).toISOString() : null,
      thumbnailUrl: data.thumbnailUrl || null,
      isActive: data.isActive !== undefined ? data.isActive : true,
      minSpend,
      maxSpend,
      totalCoupons,
      usedCount: 0,
      remainingCoupons: totalCoupons,
      perCustomerLimit,
      includedProductIds: includedProd,
      includedCategoryIds: includedCat,
      excludedProductIds: excludedProd,
      excludedCategoryIds: excludedCat,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    couponsStore.unshift(newCoupon);
    persistCouponsToDisk(couponsStore, couponUsagesStore);
    return newCoupon;
  }

  static updateCoupon(id: string, updates: Partial<CouponFormData>): CouponRecord {
    syncCouponsFromDisk(couponsStore, couponUsagesStore);
    const index = couponsStore.findIndex((c) => c.id === id);
    if (index === -1) {
      throw new Error(`Coupon with ID ${id} not found.`);
    }

    const current = couponsStore[index];

    // If updating code, check duplicate
    if (updates.code) {
      const normalized = updates.code.trim().toUpperCase().replace(/\s+/g, '');
      if (couponsStore.some((c) => c.code === normalized && c.id !== id)) {
        const err = new Error(`Coupon with code "${normalized}" already exists.`);
        (err as unknown as { status: number }).status = 409;
        throw err;
      }
      updates.code = normalized;
    }

    const total = updates.totalCoupons !== undefined
      ? (updates.totalCoupons !== '' ? Number(updates.totalCoupons) : null)
      : current.totalCoupons;

    const remaining = total !== null ? Math.max(0, total - current.usedCount) : null;

    const updated: CouponRecord = {
      ...current,
      ...updates,
      discountValue: updates.discountValue !== undefined && updates.discountValue !== ''
        ? Number(updates.discountValue)
        : current.discountValue,
      minSpend: updates.minSpend !== undefined
        ? (updates.minSpend !== '' ? Number(updates.minSpend) : null)
        : current.minSpend,
      maxSpend: updates.maxSpend !== undefined
        ? (updates.maxSpend !== '' ? Number(updates.maxSpend) : null)
        : current.maxSpend,
      totalCoupons: total,
      remainingCoupons: remaining,
      perCustomerLimit: updates.perCustomerLimit !== undefined
        ? (updates.perCustomerLimit !== '' ? Number(updates.perCustomerLimit) : null)
        : current.perCustomerLimit,
      updatedAt: new Date().toISOString(),
    };

    couponsStore[index] = updated;
    persistCouponsToDisk(couponsStore, couponUsagesStore);
    return updated;
  }

  static deleteCoupon(id: string): { success: boolean; message: string } {
    syncCouponsFromDisk(couponsStore, couponUsagesStore);
    const c = this.getCouponById(id);
    if (!c) {
      throw new Error(`Coupon with ID ${id} not found.`);
    }

    couponsStore = couponsStore.filter((item) => item.id !== id);
    delete couponUsagesStore[id];
    persistCouponsToDisk(couponsStore, couponUsagesStore);
    return { success: true, message: `Coupon "${c.code}" deleted successfully.` };
  }

  static validateAndCalculateCoupon(req: CouponEvaluationRequest): CouponEvaluationResult {
    syncCouponsFromDisk(couponsStore, couponUsagesStore);
    const coupon = this.getCouponByCode(req.couponCode);

    if (!coupon) {
      return {
        isValid: false,
        message: 'Invalid coupon code.',
        discountAmount: 0,
        eligibleSubtotal: 0,
        totalSubtotal: 0,
        finalTotal: 0,
        ineligibleItemIds: [],
        eligibleItemIds: [],
      };
    }

    if (!coupon.isActive) {
      return {
        isValid: false,
        message: 'This coupon is currently inactive.',
        discountAmount: 0,
        eligibleSubtotal: 0,
        totalSubtotal: 0,
        finalTotal: 0,
        ineligibleItemIds: [],
        eligibleItemIds: [],
      };
    }

    const now = Date.now();
    if (coupon.startDate && new Date(coupon.startDate).getTime() > now) {
      return {
        isValid: false,
        message: 'This coupon promotion has not started yet.',
        discountAmount: 0,
        eligibleSubtotal: 0,
        totalSubtotal: 0,
        finalTotal: 0,
        ineligibleItemIds: [],
        eligibleItemIds: [],
      };
    }

    if (coupon.endDate && new Date(coupon.endDate).getTime() < now) {
      return {
        isValid: false,
        message: 'This coupon has expired.',
        discountAmount: 0,
        eligibleSubtotal: 0,
        totalSubtotal: 0,
        finalTotal: 0,
        ineligibleItemIds: [],
        eligibleItemIds: [],
      };
    }

    if (coupon.totalCoupons !== null && coupon.usedCount >= coupon.totalCoupons) {
      return {
        isValid: false,
        message: 'This coupon has reached its total redemption limit.',
        discountAmount: 0,
        eligibleSubtotal: 0,
        totalSubtotal: 0,
        finalTotal: 0,
        ineligibleItemIds: [],
        eligibleItemIds: [],
      };
    }

    // Check per-customer limit
    if (req.customerId && coupon.perCustomerLimit !== null) {
      const userRedemptions = (couponUsagesStore[coupon.id] || []).filter((u) => u === req.customerId).length;
      if (userRedemptions >= coupon.perCustomerLimit) {
        return {
          isValid: false,
          message: `You have reached the maximum allowed usage (${coupon.perCustomerLimit} times) for this coupon.`,
          discountAmount: 0,
          eligibleSubtotal: 0,
          totalSubtotal: 0,
          finalTotal: 0,
          ineligibleItemIds: [],
          eligibleItemIds: [],
        };
      }
    }

    const resolveItemPrice = (it: { price?: number; unitPrice?: number }) =>
      Math.max(0, Number(it.price ?? it.unitPrice ?? 0) || 0);
    const totalSubtotal = req.items.reduce(
      (sum, it) => sum + resolveItemPrice(it) * it.quantity,
      0
    );

    // Item-level product control eligibility
    const eligibleItemIds: string[] = [];
    const ineligibleItemIds: string[] = [];
    let eligibleSubtotal = 0;

    for (const item of req.items) {
      // 1. Check exclusion first (exclusions always take absolute precedence)
      const isExcludedProduct = coupon.excludedProductIds.includes(item.productId);
      const isExcludedCategory =
        (item.categoryId && coupon.excludedCategoryIds.includes(item.categoryId)) ||
        (item.subCategoryId && coupon.excludedCategoryIds.includes(item.subCategoryId));

      if (isExcludedProduct || isExcludedCategory) {
        ineligibleItemIds.push(item.productId);
        continue;
      }

      // 2. Check inclusion rules if specified
      const hasInclusionRules =
        coupon.includedProductIds.length > 0 || coupon.includedCategoryIds.length > 0;

      if (hasInclusionRules) {
        const isIncludedProduct = coupon.includedProductIds.includes(item.productId);
        const isIncludedCategory =
          (item.categoryId && coupon.includedCategoryIds.includes(item.categoryId)) ||
          (item.subCategoryId && coupon.includedCategoryIds.includes(item.subCategoryId));

        if (!isIncludedProduct && !isIncludedCategory) {
          ineligibleItemIds.push(item.productId);
          continue;
        }
      }

      eligibleItemIds.push(item.productId);
      eligibleSubtotal += resolveItemPrice(item) * item.quantity;
    }

    if (eligibleSubtotal <= 0) {
      return {
        isValid: false,
        message: 'No items in your cart are eligible for this coupon offer.',
        discountAmount: 0,
        eligibleSubtotal: 0,
        totalSubtotal,
        finalTotal: totalSubtotal,
        ineligibleItemIds,
        eligibleItemIds,
      };
    }

    if (coupon.minSpend !== null && eligibleSubtotal < coupon.minSpend) {
      return {
        isValid: false,
        message: `Eligible item subtotal (৳${eligibleSubtotal}) is below minimum spend threshold of ৳${coupon.minSpend}.`,
        discountAmount: 0,
        eligibleSubtotal,
        totalSubtotal,
        finalTotal: totalSubtotal,
        ineligibleItemIds,
        eligibleItemIds,
      };
    }

    // Calculate discount amount
    let discount = 0;
    if (coupon.offerType === 'PERCENTAGE') {
      discount = (eligibleSubtotal * coupon.discountValue) / 100;
    } else {
      discount = Math.min(coupon.discountValue, eligibleSubtotal);
    }

    // Apply max spend cap if defined
    if (coupon.maxSpend !== null && coupon.offerType === 'PERCENTAGE' && eligibleSubtotal > coupon.maxSpend) {
      discount = (coupon.maxSpend * coupon.discountValue) / 100;
    }

    discount = Math.round(discount * 100) / 100;
    const finalTotal = Math.max(0, totalSubtotal - discount);

    return {
      isValid: true,
      message: `Coupon applied successfully! You saved ৳${discount}.`,
      discountAmount: discount,
      eligibleSubtotal,
      totalSubtotal,
      finalTotal,
      ineligibleItemIds,
      eligibleItemIds,
      offerType: coupon.offerType,
      discountValue: coupon.discountValue,
    };
  }

  static recordCouponRedemption(couponId: string, customerId: string): void {
    syncCouponsFromDisk(couponsStore, couponUsagesStore);
    const c = this.getCouponById(couponId);
    if (c) {
      c.usedCount += 1;
      if (c.totalCoupons !== null) {
        c.remainingCoupons = Math.max(0, c.totalCoupons - c.usedCount);
      }
      if (!couponUsagesStore[couponId]) {
        couponUsagesStore[couponId] = [];
      }
      couponUsagesStore[couponId].push(customerId);
      persistCouponsToDisk(couponsStore, couponUsagesStore);
    }
  }
}
