// admin/src/components/products/add-product/MediaCenterModal.tsx
"use client";

import React, { useState } from "react";
import { X, Upload, Check, Folder, Search, Image as ImageIcon, Video } from "lucide-react";
import { MediaAsset } from "./types";
import { MOCK_MEDIA_GALLERY } from "./mockCategories";

interface MediaCenterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectMedia: (asset: MediaAsset) => void;
  filterType?: "all" | "image" | "video";
}

export const MediaCenterModal: React.FC<MediaCenterModalProps> = ({
  isOpen,
  onClose,
  onSelectMedia,
  filterType = "all",
}) => {
  const [activeTab, setActiveTab] = useState<"gallery" | "upload">("gallery");
  const [selectedAsset, setSelectedAsset] = useState<MediaAsset | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [customUploads, setCustomUploads] = useState<MediaAsset[]>([]);

  if (!isOpen) return null;

  const allAssets = [...customUploads, ...MOCK_MEDIA_GALLERY].filter((asset) => {
    if (filterType !== "all" && asset.type !== filterType) return false;
    if (searchQuery && !asset.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const isVideo = file.type.startsWith("video/");
      const newAsset: MediaAsset = {
        id: `custom-${Date.now()}`,
        url: URL.createObjectURL(file),
        name: file.name,
        type: isVideo ? "video" : "image",
        size: `${Math.round(file.size / 1024)} KB`,
      };
      setCustomUploads((prev) => [newAsset, ...prev]);
      setSelectedAsset(newAsset);
      setActiveTab("gallery");
    }
  };

  const handleConfirm = () => {
    if (selectedAsset) {
      onSelectMedia(selectedAsset);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="bg-white rounded-[8px] border border-slate-200 shadow-2xl w-full max-w-3xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E2E8F0] bg-[#F1F4F7]">
          <div className="flex items-center gap-2.5">
            <Folder className="w-5 h-5 text-[#1877F2]" />
            <h2 className="text-base font-bold text-[#4D4D4D]">Media Center Gallery</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-black/5 text-[#4D4D4D] cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Controls & Search */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-3 border-b border-[#E2E8F0] bg-white">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("gallery")}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                activeTab === "gallery" ? "bg-[#1877F2] text-white" : "bg-[#F1F4F7] text-[#4D4D4D] hover:bg-gray-200"
              }`}
            >
              Gallery Assets ({allAssets.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("upload")}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                activeTab === "upload" ? "bg-[#1877F2] text-white" : "bg-[#F1F4F7] text-[#4D4D4D] hover:bg-gray-200"
              }`}
            >
              Upload Local File
            </button>
          </div>

          {activeTab === "gallery" && (
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-[#9CA3AF] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search media..."
                className="w-full h-8 pl-9 pr-3 rounded-[5px] border border-slate-200 text-xs text-[#4D4D4D] focus:outline-none focus:border-[#1877F2]"
              />
            </div>
          )}
        </div>

        {/* Content Area */}
        <div className="p-6 overflow-y-auto flex-1 min-h-[300px]">
          {activeTab === "gallery" ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {allAssets.map((asset) => {
                const isSelected = selectedAsset?.id === asset.id;
                return (
                  <div
                    key={asset.id}
                    onClick={() => setSelectedAsset(asset)}
                    className={`group relative rounded-[6px] border-2 cursor-pointer overflow-hidden transition-all p-1 bg-[#F9FAFB] ${
                      isSelected ? "border-[#1877F2] ring-2 ring-[#1877F2]/30 shadow-md" : "border-[#E2E8F0] hover:border-[#1877F2]/60"
                    }`}
                  >
                    <div className="w-full h-28 bg-[#E2E8F0] rounded-[4px] overflow-hidden flex items-center justify-center relative">
                      {asset.type === "image" ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={asset.url} alt={asset.name} className="w-full h-full object-cover" />
                      ) : (
                        <div className="flex flex-col items-center text-[#55749C]">
                          <Video className="w-8 h-8" />
                          <span className="text-[10px] font-semibold mt-1">Video</span>
                        </div>
                      )}
                      {isSelected && (
                        <div className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-[#1877F2] text-white flex items-center justify-center shadow-sm">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </div>
                      )}
                    </div>
                    <div className="mt-1.5 px-1">
                      <p className="text-[11px] font-semibold text-[#4D4D4D] truncate">{asset.name}</p>
                      <p className="text-[10px] text-[#9CA3AF]">{asset.size || "150 KB"}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-64 border-2 border-dashed border-slate-200 rounded-[8px] bg-[#F9FAFB] p-6 text-center">
              <Upload className="w-10 h-10 text-[#1877F2] mb-3 stroke-[1.75]" />
              <p className="text-sm font-semibold text-[#4D4D4D] mb-1">Upload New Media File</p>
              <p className="text-xs text-[#9CA3AF] mb-4">Supports PNG, JPG, WEBP, or MP4 (Max 15MB)</p>
              <label className="h-9 px-5 rounded-full bg-[#1877F2] hover:bg-[#1565D8] text-white text-xs font-semibold flex items-center gap-2 cursor-pointer transition-colors shadow-xs">
                <ImageIcon className="w-4 h-4" />
                <span>Browse Files</span>
                <input
                  type="file"
                  accept={filterType === "video" ? "video/*" : "image/*,video/*"}
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-3.5 border-t border-[#E2E8F0] bg-[#F1F4F7]">
          <p className="text-xs text-[#4D4D4D]">
            {selectedAsset ? (
              <span className="font-semibold text-[#1877F2]">Selected: {selectedAsset.name}</span>
            ) : (
              "No asset selected"
            )}
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="h-8 px-4 rounded-[5px] border border-slate-200 bg-white text-xs font-semibold text-[#4D4D4D] hover:bg-gray-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={!selectedAsset}
              onClick={handleConfirm}
              className="h-8 px-5 rounded-[5px] bg-[#1877F2] disabled:opacity-50 hover:bg-[#1565D8] text-xs font-semibold text-white cursor-pointer shadow-xs"
            >
              Select Asset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
