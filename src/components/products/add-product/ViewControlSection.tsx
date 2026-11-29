// admin/src/components/products/add-product/ViewControlSection.tsx
"use client";

import React from "react";
import { ProductViewControls } from "./types";

interface ViewControlSectionProps {
  viewControl: ProductViewControls;
  onChangeField: (field: string, value: unknown) => void;
}

export const ViewControlSection: React.FC<ViewControlSectionProps> = ({
  viewControl,
  onChangeField,
}) => {
  const toggleKey = (key: keyof ProductViewControls) => {
    onChangeField("viewControl", {
      ...viewControl,
      [key]: !viewControl[key],
    });
  };

  const controlsList: Array<{
    key: keyof ProductViewControls;
    label: string;
    description: string;
  }> = [
    {
      key: "showLikeLove",
      label: "Show Like / Love Number:",
      description: "Display total customer favorites / wishlist count on storefront product page",
    },
    {
      key: "showSoldUnit",
      label: "Show Sold Unit:",
      description: "Show total verified sold unit badge to build purchase confidence",
    },
    {
      key: "showTotalView",
      label: "Show Total Product View:",
      description: "Display live impression and visitor engagement counter",
    },
    {
      key: "showStockQuantity",
      label: "Show Product Stock Quantity:",
      description: "Display exact in-stock units remaining (e.g. '14 units left')",
    },
    {
      key: "showModelNumber",
      label: "Show Product Model Number:",
      description: "Surface manufacturer MPN or internal model code publicly",
    },
  ];

  return (
    <div className="bg-white border border-[#9CA3AF] rounded-[5px] p-5 shadow-xs">
      <h2 className="text-base font-bold text-[#4D4D4D] mb-4">View Control</h2>

      <div className="bg-[#F1F4F7] rounded-[5px] p-5 space-y-3">
        {controlsList.map(({ key, label, description }) => {
          const isOn = viewControl[key];
          return (
            <div
              key={key}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-2 border-b border-[#E2E8F0] last:border-none"
            >
              <div className="min-w-0 pr-2">
                <span className="text-xs font-semibold text-[#4D4D4D] block sm:inline sm:w-[300px]">
                  {label}
                </span>
                <span className="text-[11px] text-[#9CA3AF] block mt-0.5">
                  {description}
                </span>
              </div>

              {/* Toggle Switch (75x30) */}
              <button
                type="button"
                onClick={() => toggleKey(key)}
                className={`w-[75px] h-[30px] rounded-full p-1 flex items-center transition-colors cursor-pointer shrink-0 ${
                  isOn ? "bg-[#25D366] justify-end" : "bg-[#55749C] justify-start"
                }`}
              >
                <span className="w-[22px] h-[22px] rounded-full bg-white shadow-xs" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
