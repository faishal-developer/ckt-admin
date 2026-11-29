"use client";

import React, { useState } from "react";
import { X, Plus, Edit2, Trash2, Check } from "lucide-react";
import { ComboCategory } from "./types";

interface ComboCategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  categories: ComboCategory[];
  onAddCategory: (name: string, description: string) => void;
  onEditCategory: (id: string, name: string, description: string) => void;
  onDeleteCategory: (id: string) => void;
}

export const ComboCategoryModal: React.FC<ComboCategoryModalProps> = ({
  isOpen,
  onClose,
  categories,
  onAddCategory,
  onEditCategory,
  onDeleteCategory,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [isAdding, setIsAdding] = useState(false);

  if (!isOpen) return null;

  const startEdit = (cat: ComboCategory) => {
    setEditingId(cat.id);
    setName(cat.name);
    setDescription(cat.description || "");
    setIsAdding(false);
  };

  const startAdd = () => {
    setIsAdding(true);
    setEditingId(null);
    setName("");
    setDescription("");
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    if (isAdding) {
      onAddCategory(name.trim(), description.trim());
      setIsAdding(false);
      setName("");
      setDescription("");
    } else if (editingId) {
      onEditCategory(editingId, name.trim(), description.trim());
      setEditingId(null);
      setName("");
      setDescription("");
    }
  };

  const handleCancelForm = () => {
    setIsAdding(false);
    setEditingId(null);
    setName("");
    setDescription("");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-2xs p-4">
      <div className="bg-white w-full max-w-lg rounded-[8px] border border-[#E2E8F0] shadow-xl overflow-hidden flex flex-col max-h-[85vh] animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="bg-[#F9FAFB] border-b border-[#E2E8F0] px-5 py-3.5 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-[#1E293B]">
              Combo Categories Management
            </h3>
            <p className="text-xs text-[#64748B]">
              Organize package bundles by technical taxonomy and product lines.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 text-[#4D4D4D] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 overflow-y-auto flex-1 flex flex-col gap-4">
          {/* Action to show Add Form */}
          {!isAdding && !editingId && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={startAdd}
                className="h-8 px-3 rounded-[4px] bg-[#1877F2] hover:bg-[#1664d9] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>+ Add Category</span>
              </button>
            </div>
          )}

          {/* Form for Add / Edit */}
          {(isAdding || editingId) && (
            <form
              onSubmit={handleSave}
              className="bg-[#F1F4F7] border border-[#E2E8F0] p-4 rounded-[6px] flex flex-col gap-3"
            >
              <h4 className="text-xs font-bold text-[#1E293B]">
                {isAdding ? "Add New Category" : "Edit Category"}
              </h4>
              <div>
                <label className="text-[11px] font-bold text-[#4D4D4D] block mb-1">
                  Category Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Raspberry Pi Starter Kits"
                  className="w-full h-8 px-3 rounded-[4px] border border-[#9CA3AF] bg-white text-xs text-[#1E293B] focus:outline-none focus:border-[#1877F2]"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-[#4D4D4D] block mb-1">
                  Description
                </label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Short description of bundles in this category"
                  className="w-full h-8 px-3 rounded-[4px] border border-[#9CA3AF] bg-white text-xs text-[#1E293B] focus:outline-none focus:border-[#1877F2]"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleCancelForm}
                  className="h-7 px-3 rounded-[4px] border border-[#9CA3AF] text-xs font-semibold text-[#4D4D4D] hover:bg-gray-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-7 px-3 rounded-[4px] bg-[#1877F2] text-white text-xs font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <Check className="w-3 h-3" />
                  <span>Save Category</span>
                </button>
              </div>
            </form>
          )}

          {/* Category List */}
          <div className="flex flex-col gap-2">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="bg-white border border-[#E2E8F0] p-3 rounded-[5px] flex items-center justify-between gap-3 hover:border-[#CBD5E1] transition-colors"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#1E293B]">
                      {cat.name}
                    </span>
                    <span className="text-[10px] bg-[#E2EDF4] text-[#1877F2] px-2 py-0.2 rounded-full font-semibold">
                      {cat.comboCount} Combos
                    </span>
                  </div>
                  {cat.description && (
                    <p className="text-[11px] text-[#64748B] truncate mt-0.5">
                      {cat.description}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => startEdit(cat)}
                    className="w-7 h-7 rounded-[4px] hover:bg-gray-100 text-[#4D4D4D] flex items-center justify-center transition-colors cursor-pointer"
                    title="Edit category"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteCategory(cat.id)}
                    className="w-7 h-7 rounded-[4px] hover:bg-red-50 text-[#FF3300] flex items-center justify-center transition-colors cursor-pointer"
                    title="Delete category"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-[#F9FAFB] border-t border-[#E2E8F0] px-5 py-3 flex items-center justify-end">
          <button
            type="button"
            onClick={onClose}
            className="h-8 px-4 rounded-[4px] bg-gray-200 hover:bg-gray-300 text-xs font-semibold text-[#1E293B] cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
