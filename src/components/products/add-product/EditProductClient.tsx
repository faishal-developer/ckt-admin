"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import { AddProductForm } from "./AddProductForm";
import { ProductFormData } from "./types";

function parseNumberParam(value: string | null): number | undefined {
  if (!value) return undefined;
  const cleaned = Number(value.replace(/[^\d.-]/g, ""));
  return Number.isFinite(cleaned) && cleaned > 0 ? cleaned : undefined;
}

export const EditProductClient: React.FC = () => {
  const searchParams = useSearchParams();

  const sku = searchParams.get("sku") ?? "";
  const name = searchParams.get("name") ?? "";
  const spec = searchParams.get("spec") ?? "";
  const regularPrice = parseNumberParam(searchParams.get("regularPrice"));
  const specialPrice = parseNumberParam(searchParams.get("specialPrice"));
  const category = searchParams.get("category") ?? "";
  const tagsParam = searchParams.get("tags") ?? "";

  const initialData: Partial<ProductFormData> = {};

  if (name) {
    initialData.titleEn = name;
    initialData.metaTitleEn = `${name} | CKT`;
    initialData.alternativeText = spec ? `${name} - ${spec}` : name;
  }
  if (spec) {
    initialData.shortDescription = spec;
    initialData.metaDescriptionEn = name ? `${name} — ${spec}` : spec;
  }
  if (sku) {
    initialData.sellerSku = sku;
  }
  if (regularPrice !== undefined) {
    initialData.regularPrice = regularPrice;
  }
  if (specialPrice !== undefined) {
    initialData.specialPrice = specialPrice;
  }
  if (category) {
    initialData.selectedCategoryIds = [category.toLowerCase().replace(/\s+/g, "-")];
    initialData.mainCategoryId = category.toLowerCase().replace(/\s+/g, "-");
  }
  if (tagsParam) {
    const parsedTags = tagsParam
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
    if (parsedTags.length > 0) {
      initialData.tagIds = parsedTags;
    }
  }

  return (
    <AddProductForm
      key={searchParams.toString()}
      mode="edit"
      initialData={Object.keys(initialData).length > 0 ? initialData : undefined}
    />
  );
};
