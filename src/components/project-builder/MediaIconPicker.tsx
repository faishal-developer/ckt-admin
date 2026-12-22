"use client";

import React, { useRef, useState } from "react";
import { Camera, Folder, Upload } from "lucide-react";
import { MediaCenterModal } from "@/components/products/add-product/MediaCenterModal";

interface MediaIconPickerProps {
  iconUrl: string | null;
  onChange: (url: string | null) => void;
  label?: string;
}

export const MediaIconPicker: React.FC<MediaIconPickerProps> = ({
  iconUrl,
  onChange,
  label = "Icon",
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isMediaOpen, setIsMediaOpen] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onChange(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  return (
    <div className="flex items-center gap-2 shrink-0">
      <div className="flex flex-col items-center gap-0.5">
        <span className="text-[10px] font-semibold text-[#4D4D4D]">{label}</span>
        <div className="w-[59px] h-[59px] rounded-[4px] bg-[#E5E5E5] border border-slate-200 overflow-hidden flex items-center justify-center relative group">
          {iconUrl ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={iconUrl} alt="Icon preview" className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => onChange(null)}
                title="Remove icon"
                className="absolute inset-0 bg-black/40 text-white text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
              >
                Clear
              </button>
            </>
          ) : (
            <Camera className="w-5 h-5 text-[#4D4D4D]" />
          )}
        </div>
      </div>

      <div className="flex flex-col gap-1.5 mt-3.5">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg,image/svg+xml,image/webp"
          onChange={handleFileChange}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="w-[99.5px] h-[24.5px] rounded-[3px] bg-white border border-slate-200 hover:border-[#1877F2] text-[11px] font-semibold text-[#4D4D4D] flex items-center justify-center gap-1 cursor-pointer"
        >
          <Upload className="w-3 h-3 text-[#1877F2]" />
          <span>Upload</span>
        </button>
        <button
          type="button"
          onClick={() => setIsMediaOpen(true)}
          className="w-[99.5px] h-[24.5px] rounded-[3px] bg-white border border-slate-200 hover:border-[#1877F2] text-[11px] font-semibold text-[#4D4D4D] flex items-center justify-center gap-1 cursor-pointer"
        >
          <Folder className="w-3 h-3 text-[#1877F2]" />
          <span>Media Center</span>
        </button>
      </div>

      <MediaCenterModal
        isOpen={isMediaOpen}
        onClose={() => setIsMediaOpen(false)}
        filterType="image"
        onSelectMedia={(asset) => onChange(asset.url)}
      />
    </div>
  );
};
