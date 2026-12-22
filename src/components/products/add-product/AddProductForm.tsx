// admin/src/components/products/add-product/AddProductForm.tsx
"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, AlertCircle, ArrowLeft, Eye } from "lucide-react";
import Link from "next/link";
import { ProductFormData } from "./types";
import { ProductBasicInfoSection } from "./ProductBasicInfoSection";
import { MediaUploadSection } from "./MediaUploadSection";
import { VariantPricingMatrix } from "./VariantPricingMatrix";
import { SpecificationSection } from "./SpecificationSection";
import { ProductAttributeSection } from "./ProductAttributeSection";
import { ProductTagSection } from "./ProductTagSection";
import { WarrantySection } from "./WarrantySection";
import { ViewControlSection } from "./ViewControlSection";

interface AddProductFormProps {
  initialData?: Partial<ProductFormData>;
  mode?: "create" | "edit";
  onSuccess?: (payload: ProductFormData) => void;
}

const DEFAULT_FORM_DATA: ProductFormData = {
  titleEn: "",
  titleBn: "",
  metaTitleEn: "",
  metaDescriptionEn: "",
  shortDescription: "",
  brand: "",
  isNoBrand: false,
  selectedCategoryIds: ["cat-arduino", "cat-arduino-uno"],
  mainCategoryId: "cat-arduino-uno",
  images: [
    {
      slotIndex: 0,
      url: "https://images.unsplash.com/photo-1553406830-ef2513450d76?w=400&auto=format&fit=crop&q=60",
      altText: "Arduino UNO R3 DIP Board",
    },
  ],
  alternativeText: "Arduino UNO R3 DIP Development Board with USB Cable",
  videoFileUrl: "",
  videoFileName: "",
  videoYoutubeUrl: "https://www.youtube.com/watch?v=nL34z543fZw",
  videoTitle: "Getting Started with Arduino UNO R3",
  videoAltText: "Tutorial video showing unboxing and Arduino IDE LED blink test",
  regularPrice: 3000,
  specialPrice: 2500,
  stockQuantity: 150,
  sellerSku: "CPBD-UNO-R3-DIP",
  hasQuantityPricing: true,
  variants: [
    {
      id: "var-1",
      attributeLabel: "A",
      variantValue: "28",
      imageUrl: "https://images.unsplash.com/photo-1553406830-ef2513450d76?w=200&auto=format&fit=crop&q=60",
      tiers: [
        { id: "t1-1", minQuantity: 1, discountPrice: 300 },
        { id: "t1-2", minQuantity: 5, discountPrice: 290 },
        { id: "t1-3", minQuantity: 15, discountPrice: 285 },
      ],
      startDate: "11/20/2026",
      endDate: "12/31/2026",
    },
    {
      id: "var-2",
      attributeLabel: "A",
      variantValue: "30",
      imageUrl: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=200&auto=format&fit=crop&q=60",
      tiers: [
        { id: "t2-1", minQuantity: 1, discountPrice: 320 },
        { id: "t2-2", minQuantity: 5, discountPrice: 310 },
        { id: "t2-3", minQuantity: 15, discountPrice: 300 },
      ],
      startDate: "11/20/2026",
      endDate: "12/31/2026",
    },
  ],
  dimensions: {
    unit: "mm",
    length: 68.6,
    width: 53.4,
    height: 15.0,
  },
  weight: {
    unit: "gram",
    weight: 25,
  },
  specificationsEn: `• Microcontroller: ATmega328P (DIP-28)
• Operating Voltage: 5V DC
• Input Voltage (Recommended): 7-12V DC
• Digital I/O Pins: 14 (6 provide PWM output)
• Analog Input Pins: 6
• Flash Memory: 32 KB (ATmega328P)
• Clock Speed: 16 MHz`,
  specificationsBn: `• মাইক্রোকন্ট্রোলার: এটিমেগা৩২৮পি (ডিআইপি-২৮)
• অপারেটিং ভোল্টেজ: ৫ ভোল্ট ডিসি
• ইনপুট ভোল্টেজ (সুপারিশকৃত): ৭-১২ ভোল্ট ডিসি
• ডিজিটাল আই/ও পিন: ১৪টি (৬টি পিডব্লিউএম)
• অ্যানালগ ইনপুট পিন: ৬টি
• ক্লক স্পিড: ১৬ মেগাহার্টজ`,
  descriptionEn: `The Arduino Uno R3 is a microcontroller board based on the ATmega328P. It has 14 digital input/output pins (of which 6 can be used as PWM outputs), 6 analog inputs, a 16 MHz ceramic resonator, a USB connection, a power jack, an ICSP header, and a reset button. Perfect for robotics, automation, and DIY electronics prototyping.`,
  descriptionBn: `আরডুইনো ইউনো আর৩ হলো এটিমেগা৩২৮পি ভিত্তিক একটি জনপ্রিয় ওপেন-সোর্স মাইক্রোকন্ট্রোলার বোর্ড। রোবোটিক্স, আইওটি এবং বিভিন্ন ইলেকট্রনিক্স প্রজেক্টের জন্য এটি আদর্শ।`,
  warranty: {
    enabled: true,
    type: "Seller Warranty",
    duration: "1 Month",
    policy: "Replacement warranty valid for manufacturing defects only. Burnt, broken, or physically damaged units will not be honored.",
  },
  viewControl: {
    showLikeLove: false,
    showSoldUnit: true,
    showTotalView: false,
    showStockQuantity: false,
    showModelNumber: false,
  },
};

export const AddProductForm: React.FC<AddProductFormProps> = ({
  initialData,
  mode = "create",
  onSuccess,
}) => {
  const router = useRouter();
  const [formData, setFormData] = useState<ProductFormData>({
    ...DEFAULT_FORM_DATA,
    ...initialData,
  });

  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [submittedPayload, setSubmittedPayload] = useState<ProductFormData | null>(null);
  const [showPayloadModal, setShowPayloadModal] = useState(false);

  const handleFieldChange = (field: string, value: unknown) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const validateForm = (isDraft: boolean): boolean => {
    const errors: string[] = [];
    if (!formData.titleEn.trim()) {
      errors.push("Product Title (English) is required.");
    }
    if (!isDraft) {
      if (!formData.titleBn.trim()) {
        errors.push("Product Title (Bangla) is required.");
      }
      if (formData.selectedCategoryIds.length === 0) {
        errors.push("At least one Product Category must be selected.");
      }
      if (!formData.images.some((img) => img.slotIndex === 0 && img.url)) {
        errors.push("Thumbnail Image (Slot 1) is required.");
      }
      if (formData.regularPrice === "" || Number(formData.regularPrice) <= 0) {
        errors.push("Valid Regular Price is required.");
      }
    }
    setValidationErrors(errors);
    return errors.length === 0;
  };

  const handleSubmit = (status: "draft" | "published") => {
    const isDraft = status === "draft";
    const isValid = validateForm(isDraft);
    if (!isValid) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const payload: ProductFormData = {
      ...formData,
      status,
    };

    setSubmittedPayload(payload);
    onSuccess?.(payload);
  };

  return (
    <div className="max-w-[1080px] mx-auto py-6 px-4 space-y-8 sm:space-y-10">
      {/* Top Header Navigation & Title Pill */}
      <div className="flex items-center justify-between">
        <Link
          href="/products"
          className="flex items-center gap-2 text-xs font-semibold text-[#4D4D4D] hover:text-[#1877F2] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Products</span>
        </Link>
      </div>

      {/* Top Centered Pill Badge (max-w-[500px] h-[50px] mx-auto bg-white border border-slate-200 rounded-full) */}
      <div className="max-w-[500px] h-[50px] mx-auto bg-white border border-slate-200 rounded-full flex items-center justify-center shadow-xs">
        <h1 className="font-semibold text-[#4D4D4D] text-lg sm:text-xl">
          {mode === "edit" ? "Edit Product" : "Add New Product"}
        </h1>
      </div>

      {/* Validation Alert */}
      {validationErrors.length > 0 && (
        <div className="p-4 bg-red-50 border border-red-300 rounded-[5px] flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="text-xs font-bold text-red-800">
              Please resolve the following required fields:
            </p>
            <ul className="list-disc list-inside text-xs text-red-700 space-y-0.5">
              {validationErrors.map((err, idx) => (
                <li key={idx}>{err}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Success Banner */}
      {submittedPayload && (
        <div className="p-4 bg-emerald-50 border border-emerald-300 rounded-[5px] flex flex-wrap items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
            <div>
              <p className="text-xs font-bold text-emerald-900">
                Product Successfully Saved ({submittedPayload.status === "published" ? "Published" : "Draft"})!
              </p>
              <p className="text-[11px] text-emerald-700">
                SKU: {submittedPayload.sellerSku || "Auto-assigned"} | Title: {submittedPayload.titleEn}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowPayloadModal(true)}
              className="h-8 px-3 rounded-full bg-white border border-emerald-400 text-emerald-800 text-xs font-semibold hover:bg-emerald-100 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" /> Inspect JSON Payload
            </button>
            <button
              type="button"
              onClick={() => router.push("/products")}
              className="h-8 px-4 rounded-full bg-[#1877F2] text-white text-xs font-semibold hover:bg-[#1565D8] transition-colors cursor-pointer"
            >
              Go to Product List
            </button>
          </div>
        </div>
      )}

      {/* SECTION 1: Product Title, Category and Brand */}
      <ProductBasicInfoSection
        titleEn={formData.titleEn}
        titleBn={formData.titleBn}
        metaTitleEn={formData.metaTitleEn}
        metaDescriptionEn={formData.metaDescriptionEn}
        shortDescription={formData.shortDescription}
        brand={formData.brand}
        isNoBrand={formData.isNoBrand}
        selectedCategoryIds={formData.selectedCategoryIds}
        mainCategoryId={formData.mainCategoryId}
        onChangeField={handleFieldChange}
      />

      {/* SECTION 2: Image * & Video */}
      <MediaUploadSection
        images={formData.images}
        alternativeText={formData.alternativeText}
        videoFileUrl={formData.videoFileUrl}
        videoFileName={formData.videoFileName}
        videoYoutubeUrl={formData.videoYoutubeUrl}
        videoTitle={formData.videoTitle}
        videoAltText={formData.videoAltText}
        onChangeField={handleFieldChange}
      />

      {/* SECTION 3: Product Description, Basic Price & Stock, and Quantity Price & Time */}
      <VariantPricingMatrix
        regularPrice={formData.regularPrice}
        specialPrice={formData.specialPrice}
        stockQuantity={formData.stockQuantity}
        sellerSku={formData.sellerSku}
        hasQuantityPricing={formData.hasQuantityPricing}
        variants={formData.variants}
        onChangeField={handleFieldChange}
      />

      {/* SECTION 4: Product Specification & Detailed Description */}
      <SpecificationSection
        dimensions={formData.dimensions}
        weight={formData.weight}
        specificationsEn={formData.specificationsEn}
        specificationsBn={formData.specificationsBn}
        descriptionEn={formData.descriptionEn}
        descriptionBn={formData.descriptionBn}
        onChangeField={handleFieldChange}
      />

      {/* SECTION 4.5: Optional Product Attributes */}
      <ProductAttributeSection
        attributes={formData.attributes || []}
        onChange={(attrs) => handleFieldChange("attributes", attrs)}
        selectedCategoryId={formData.mainCategoryId}
      />

      {/* SECTION 4.6: Optional Product Tags */}
      <ProductTagSection
        selectedTagIds={formData.tagIds || []}
        onChange={(tags) => handleFieldChange("tagIds", tags)}
        selectedCategoryId={formData.mainCategoryId}
      />

      {/* SECTION 5: Warranty */}
      <WarrantySection
        warranty={formData.warranty}
        onChangeField={handleFieldChange}
      />

      {/* SECTION 6: View Control */}
      <ViewControlSection
        viewControl={formData.viewControl}
        onChangeField={handleFieldChange}
      />

      {/* SECTION 7: Bottom Action Bar */}
      <div className="flex flex-wrap items-center justify-end gap-4 sm:gap-[37px] pt-4 pb-12">
        <button
          type="button"
          onClick={() => handleSubmit("draft")}
          className="w-full sm:w-[250px] h-[50px] rounded-full bg-[#1877F2] hover:bg-[#1565D8] text-white font-bold text-sm tracking-wide transition-colors cursor-pointer shadow-md flex items-center justify-center"
        >
          Save as Draft
        </button>

        <button
          type="button"
          onClick={() => handleSubmit("published")}
          className="w-full sm:w-[250px] h-[50px] rounded-full bg-[#1877F2] hover:bg-[#1565D8] text-white font-bold text-sm tracking-wide transition-colors cursor-pointer shadow-md flex items-center justify-center"
        >
          Save and Publish
        </button>
      </div>

      {/* Payload Inspection Modal */}
      {showPayloadModal && submittedPayload && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-[8px] border border-slate-200 max-w-2xl w-full p-6 space-y-4 shadow-2xl max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-sm font-bold text-[#4D4D4D]">Submitted Product API Payload</h3>
              <button
                type="button"
                onClick={() => setShowPayloadModal(false)}
                className="text-xs text-[#9CA3AF] hover:text-[#4D4D4D]"
              >
                Close
              </button>
            </div>
            <pre className="text-xs bg-gray-900 text-emerald-400 p-4 rounded-[6px] overflow-auto flex-1 font-mono">
              {JSON.stringify(submittedPayload, null, 2)}
            </pre>
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setShowPayloadModal(false)}
                className="h-8 px-4 rounded-[5px] bg-[#1877F2] text-white text-xs font-semibold cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
