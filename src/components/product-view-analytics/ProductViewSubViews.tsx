"use client";

import React from "react";
import { ProductViewTabId } from "@/types/productViewAnalytics";
import { ProductBaseTab } from "@/components/analytics/ProductBaseTab";
import { CategoryBaseTab } from "@/components/analytics/CategoryBaseTab";
import { VisitorBaseTab } from "@/components/analytics/VisitorBaseTab";

interface ProductViewSubViewsProps {
  activeTab: ProductViewTabId;
}

export const ProductViewSubViews: React.FC<ProductViewSubViewsProps> = ({
  activeTab,
}) => {
  if (activeTab === "product-base") {
    return <ProductBaseTab />;
  }

  if (activeTab === "category-base") {
    return <CategoryBaseTab />;
  }

  // visitor-base
  return <VisitorBaseTab />;
};
