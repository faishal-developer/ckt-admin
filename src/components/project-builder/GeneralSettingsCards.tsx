"use client";

import React from "react";
import { BundleDiscountType, OutOfStockBehavior, ProjectGeneralSettings } from "./types";

interface GeneralSettingsCardsProps {
  projectName: string;
  onProjectNameChange: (val: string) => void;
  settings: ProjectGeneralSettings;
  onUpdateField: <K extends keyof ProjectGeneralSettings>(
    key: K,
    value: ProjectGeneralSettings[K]
  ) => void;
}

const inputCls =
  "w-full h-[49px] px-3.5 rounded-[5px] bg-white border border-[#9CA3AF] text-sm text-[#4D4D4D] focus:outline-none focus:border-[#1877F2]";

export const GeneralSettingsCards: React.FC<GeneralSettingsCardsProps> = ({
  projectName,
  onProjectNameChange,
  settings,
  onUpdateField,
}) => {
  return (
    <div className="flex flex-col gap-5">
      {/* Card 1 — Identity, Storefront Copy & SEO */}
      <div className="bg-[#F9FAFB] border border-[#9CA3AF] rounded-[10px] p-5 flex flex-col gap-4">
        <div className="grid grid-cols-1 md:grid-cols-[230px_1fr] gap-2 md:gap-4 items-start">
          <label className="text-sm font-semibold text-[#4D4D4D] pt-3">
            Store / Project Name <span className="text-[#FF3300]">*</span>
          </label>
          <div className="flex flex-col gap-1">
            <input
              type="text"
              required
              value={projectName}
              onChange={(e) => onProjectNameChange(e.target.value)}
              className={inputCls}
            />
            <span className="text-[11px] text-[#9CA3AF]">
              Set Project / Store Display Name
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[230px_1fr] gap-2 md:gap-4 items-start">
          <label className="text-sm font-semibold text-[#4D4D4D] pt-3">
            Store / Project Tagline
          </label>
          <div className="flex flex-col gap-1.5">
            <input
              type="text"
              value={settings.tagline}
              onChange={(e) => onUpdateField("tagline", e.target.value)}
              className={inputCls}
            />
            <input
              type="text"
              value={settings.metaTitle}
              onChange={(e) => onUpdateField("metaTitle", e.target.value)}
              placeholder="Meta Title"
              className="w-full h-[38px] px-3 rounded-[5px] bg-white border border-[#E2E8F0] text-xs text-[#4D4D4D] focus:outline-none focus:border-[#1877F2]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[230px_1fr] gap-2 md:gap-4 items-start">
          <label className="text-sm font-semibold text-[#4D4D4D] pt-3">
            Store / Project Description
          </label>
          <div className="flex flex-col gap-1.5">
            <textarea
              rows={2}
              value={settings.description}
              onChange={(e) => onUpdateField("description", e.target.value)}
              className="w-full min-h-[49px] p-3 rounded-[5px] bg-white border border-[#9CA3AF] text-sm text-[#4D4D4D] focus:outline-none focus:border-[#1877F2]"
            />
            <input
              type="text"
              value={settings.metaDescription}
              onChange={(e) => onUpdateField("metaDescription", e.target.value)}
              placeholder="Meta Description"
              className="w-full h-[38px] px-3 rounded-[5px] bg-white border border-[#E2E8F0] text-xs text-[#4D4D4D] focus:outline-none focus:border-[#1877F2]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[230px_1fr] gap-2 md:gap-4 items-start">
          <label className="text-sm font-semibold text-[#4D4D4D] pt-3">
            Welcome Text
          </label>
          <div className="flex flex-col gap-1.5">
            <input
              type="text"
              value={settings.welcomeText}
              onChange={(e) => onUpdateField("welcomeText", e.target.value)}
              className={inputCls}
            />
            <input
              type="text"
              value={settings.keywords}
              onChange={(e) => onUpdateField("keywords", e.target.value)}
              placeholder="Keywords (comma-separated SEO keywords)"
              className="w-full h-[38px] px-3 rounded-[5px] bg-white border border-[#E2E8F0] text-xs text-[#4D4D4D] focus:outline-none focus:border-[#1877F2]"
            />
          </div>
        </div>
      </div>

      {/* Card 2 — Regional, Currency & Localization Settings */}
      <div className="bg-[#F9FAFB] border border-[#9CA3AF] rounded-[10px] p-5 flex flex-col gap-4">
        {[
          { label: "Country", key: "country" as const, placeholder: "Bangladesh" },
          { label: "Currency (default/taka)", key: "currency" as const, placeholder: "BDT (৳)" },
          { label: "Time Zone", key: "timeZone" as const, placeholder: "Asia/Dhaka (UTC+06:00)" },
          { label: "Date/Time Format", key: "dateTimeFormat" as const, placeholder: "DD/MM/YYYY hh:mm A" },
          { label: "Language (Multi-language support)", key: "languages" as const, placeholder: "English, বাংলা" },
        ].map((row) => (
          <div
            key={row.key}
            className="grid grid-cols-1 md:grid-cols-[230px_1fr] gap-2 md:gap-4 items-center"
          >
            <label className="text-sm font-semibold text-[#4D4D4D]">{row.label}</label>
            <input
              type="text"
              value={settings[row.key]}
              placeholder={row.placeholder}
              onChange={(e) => onUpdateField(row.key, e.target.value)}
              className={inputCls}
            />
          </div>
        ))}
      </div>

      {/* Card 3 — Contact, Location & Builder Rules */}
      <div className="bg-[#F9FAFB] border border-[#9CA3AF] rounded-[10px] p-5 flex flex-col gap-4">
        {[
          { label: "Store / Support Email", key: "storeEmail" as const },
          { label: "Store / Support Phone", key: "storePhone" as const },
          { label: "Store Address 1", key: "address1" as const },
          { label: "Store Address 2", key: "address2" as const },
          { label: "City", key: "city" as const },
          { label: "Zip Code", key: "zipCode" as const },
          { label: "Google Location / Map Embed", key: "googleMapEmbed" as const },
        ].map((row) => (
          <div
            key={row.key}
            className="grid grid-cols-1 md:grid-cols-[230px_1fr] gap-2 md:gap-4 items-center"
          >
            <label className="text-sm font-semibold text-[#4D4D4D]">{row.label}</label>
            <input
              type="text"
              value={settings[row.key]}
              onChange={(e) => onUpdateField(row.key, e.target.value)}
              className={inputCls}
            />
          </div>
        ))}

        {/* Row 8: Bundle Discount */}
        <div className="grid grid-cols-1 md:grid-cols-[230px_1fr] gap-2 md:gap-4 items-center">
          <label className="text-sm font-semibold text-[#4D4D4D]">
            Builder Bundle Discount
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <select
              value={settings.bundleDiscountType}
              onChange={(e) =>
                onUpdateField("bundleDiscountType", e.target.value as BundleDiscountType)
              }
              className={inputCls}
            >
              <option value="NONE">None (Sum individual prices)</option>
              <option value="PERCENT">Percentage (%)</option>
              <option value="FIXED">Fixed Amount (৳)</option>
            </select>
            <input
              type="number"
              min={0}
              disabled={settings.bundleDiscountType === "NONE"}
              value={settings.bundleDiscountValue}
              onChange={(e) => onUpdateField("bundleDiscountValue", Number(e.target.value))}
              placeholder="Discount Value"
              className={`${inputCls} disabled:opacity-50`}
            />
          </div>
        </div>

        {/* Row 9: Out-of-Stock & Quote Mode */}
        <div className="grid grid-cols-1 md:grid-cols-[230px_1fr] gap-2 md:gap-4 items-center">
          <label className="text-sm font-semibold text-[#4D4D4D]">
            Out-of-Stock &amp; Quote Mode
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <select
              value={settings.outOfStockBehavior}
              onChange={(e) =>
                onUpdateField("outOfStockBehavior", e.target.value as OutOfStockBehavior)
              }
              className={inputCls}
            >
              <option value="SHOW_DISABLED">Show Out-of-Stock (Disabled)</option>
              <option value="HIDE">Auto-Hide Out-of-Stock</option>
            </select>
            <label className="h-[49px] px-3.5 rounded-[5px] bg-white border border-[#9CA3AF] flex items-center justify-between text-xs font-semibold text-[#4D4D4D] cursor-pointer">
              <span>Allow Custom Build Quote</span>
              <input
                type="checkbox"
                checked={settings.allowQuoteRequest}
                onChange={(e) => onUpdateField("allowQuoteRequest", e.target.checked)}
                className="w-4 h-4 accent-[#1877F2]"
              />
            </label>
          </div>
        </div>

        {/* Row 10: Storefront Hero Banner / Guide URL */}
        <div className="grid grid-cols-1 md:grid-cols-[230px_1fr] gap-2 md:gap-4 items-center">
          <label className="text-sm font-semibold text-[#4D4D4D]">
            Hero Banner &amp; Guide URL
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              value={settings.bannerUrl}
              onChange={(e) => onUpdateField("bannerUrl", e.target.value)}
              placeholder="Hero Banner Image URL"
              className={inputCls}
            />
            <input
              type="text"
              value={settings.guidePdfUrl}
              onChange={(e) => onUpdateField("guidePdfUrl", e.target.value)}
              placeholder="Assembly Guide PDF URL"
              className={inputCls}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
