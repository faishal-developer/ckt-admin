import {
  LoyaltyRulesSettings,
  LoyaltyTierConfig,
  LoyaltyTierName,
} from './types';

/**
 * Calculates current tier, next tier, and rank progress percentage
 * based on cumulative completed spend in BDT.
 */
export function calculateTierProgression(
  spendBDT: number,
  tiers: LoyaltyTierConfig[]
): {
  tier: LoyaltyTierName;
  discountPercent: number;
  nextTierName: LoyaltyTierName | 'Max';
  nextTierTargetSpendBDT: number;
  progressPercent: number;
} {
  const sorted = [...tiers].sort(
    (a, b) => a.minCumulativeSpendBDT - b.minCumulativeSpendBDT
  );

  let currentTier = sorted[0];
  let nextTier: LoyaltyTierConfig | null = null;

  for (let i = 0; i < sorted.length; i++) {
    if (spendBDT >= sorted[i].minCumulativeSpendBDT) {
      currentTier = sorted[i];
      nextTier = sorted[i + 1] ?? null;
    } else {
      if (!nextTier) {
        nextTier = sorted[i];
      }
      break;
    }
  }

  if (!nextTier) {
    return {
      tier: currentTier.name,
      discountPercent: currentTier.discountPercent,
      nextTierName: 'Max',
      nextTierTargetSpendBDT: currentTier.minCumulativeSpendBDT,
      progressPercent: 100,
    };
  }

  const range = nextTier.minCumulativeSpendBDT - currentTier.minCumulativeSpendBDT;
  const progressRaw =
    range > 0
      ? Math.floor(
          ((spendBDT - currentTier.minCumulativeSpendBDT) / range) * 100
        )
      : 0;

  const progressPercent = Math.min(100, Math.max(0, progressRaw));

  return {
    tier: currentTier.name,
    discountPercent: currentTier.discountPercent,
    nextTierName: nextTier.name,
    nextTierTargetSpendBDT: nextTier.minCumulativeSpendBDT,
    progressPercent,
  };
}

/**
 * Calculates discount on order items applying anti-stacking rules.
 */
export function calculateLoyaltyOrderDiscount(
  orderSubtotalBDT: number,
  customerTier: LoyaltyTierConfig,
  rules: LoyaltyRulesSettings,
  promotionalSubtotalBDT: number = 0
): {
  eligibleSubtotalBDT: number;
  excludedSubtotalBDT: number;
  discountAmountBDT: number;
  applied: boolean;
} {
  if (!rules.enableGlobally || !customerTier.isActive) {
    return {
      eligibleSubtotalBDT: 0,
      excludedSubtotalBDT: orderSubtotalBDT,
      discountAmountBDT: 0,
      applied: false,
    };
  }

  if (orderSubtotalBDT < customerTier.minOrderSpendBDT) {
    return {
      eligibleSubtotalBDT: 0,
      excludedSubtotalBDT: orderSubtotalBDT,
      discountAmountBDT: 0,
      applied: false,
    };
  }

  const excludedSubtotalBDT = Math.min(
    orderSubtotalBDT,
    promotionalSubtotalBDT
  );
  const eligibleSubtotalBDT = Math.max(
    0,
    orderSubtotalBDT - excludedSubtotalBDT
  );

  let discountAmountBDT = Math.floor(
    (eligibleSubtotalBDT * customerTier.discountPercent) / 100
  );

  if (
    customerTier.maxDiscountCapBDT &&
    customerTier.maxDiscountCapBDT > 0 &&
    discountAmountBDT > customerTier.maxDiscountCapBDT
  ) {
    discountAmountBDT = customerTier.maxDiscountCapBDT;
  }

  return {
    eligibleSubtotalBDT,
    excludedSubtotalBDT,
    discountAmountBDT,
    applied: discountAmountBDT > 0,
  };
}

/**
 * Format numbers with comma grouping in BDT format.
 */
export function formatBDT(amount: number): string {
  return new Intl.NumberFormat('en-IN').format(amount);
}
