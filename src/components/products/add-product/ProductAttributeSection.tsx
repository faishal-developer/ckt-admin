// admin/src/components/products/add-product/ProductAttributeSection.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { SlidersHorizontal, Plus, Trash2, Check } from 'lucide-react';
import { ProductSelectedAttribute } from './types';
import { AttributeItem } from '@/components/attributes/types';
import { INITIAL_MOCK_ATTRIBUTES } from '@/components/attributes/mockAttributes';

interface ProductAttributeSectionProps {
  attributes: ProductSelectedAttribute[];
  onChange: (attributes: ProductSelectedAttribute[]) => void;
  selectedCategoryId?: string;
}

export const ProductAttributeSection: React.FC<ProductAttributeSectionProps> = ({
  attributes = [],
  onChange,
  selectedCategoryId,
}) => {
  const [availableAttributes, setAvailableAttributes] = useState<AttributeItem[]>(INITIAL_MOCK_ATTRIBUTES);

  useEffect(() => {
    let mounted = true;
    async function loadCatalogAttributes() {
      try {
        const params = new URLSearchParams();
        params.set('status', 'active');
        if (selectedCategoryId) {
          params.set('categoryId', selectedCategoryId);
          params.set('includeGlobal', 'true');
        }

        const res = await fetch(`/api/admin/attributes?${params.toString()}`);
        if (res.ok) {
          const json = await res.json();
          if (mounted && json.data) {
            setAvailableAttributes(json.data);
          }
        }
      } catch {
        // Fallback to INITIAL_MOCK_ATTRIBUTES
      }
    }

    loadCatalogAttributes();
    return () => { mounted = false; };
  }, [selectedCategoryId]);

  const handleAddAttributeGroup = () => {
    // Find first unused attribute from available
    const usedIds = new Set(attributes.map((a) => a.attributeId));
    const firstUnused = availableAttributes.find((a) => !usedIds.has(a.id)) || availableAttributes[0];

    if (!firstUnused) return;

    const newGroup: ProductSelectedAttribute = {
      attributeId: firstUnused.id,
      attributeSetName: firstUnused.attributeSetName,
      attributeName: firstUnused.attributeName,
      selectedValues: [],
    };

    onChange([...attributes, newGroup]);
  };

  const handleSelectAttributeDefinition = (index: number, attrId: string) => {
    const targetDef = availableAttributes.find((a) => a.id === attrId);
    if (!targetDef) return;

    const updated = [...attributes];
    updated[index] = {
      attributeId: targetDef.id,
      attributeSetName: targetDef.attributeSetName,
      attributeName: targetDef.attributeName,
      selectedValues: [],
    };
    onChange(updated);
  };

  const handleToggleValue = (groupIndex: number, val: string) => {
    const updated = [...attributes];
    const group = updated[groupIndex];
    const exists = group.selectedValues.includes(val);

    if (exists) {
      group.selectedValues = group.selectedValues.filter((v) => v !== val);
    } else {
      group.selectedValues = [...group.selectedValues, val];
    }

    onChange(updated);
  };

  const handleRemoveGroup = (index: number) => {
    onChange(attributes.filter((_, i) => i !== index));
  };

  return (
    <div className="bg-white border border-[#9CA3AF] rounded-[5px] p-4 sm:p-6 space-y-5">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-gray-100">
        <div>
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-5 h-5 text-[#1877F2]" />
            <h3 className="text-base sm:text-lg font-bold text-[#4D4D4D]">
              Product Attributes (Optional)
            </h3>
          </div>
          <p className="text-xs text-[#9CA3AF] mt-0.5">
            Configure optional specifications, size charts, or product variations (e.g. Size, Color, Capacity).
          </p>
        </div>

        <button
          type="button"
          onClick={handleAddAttributeGroup}
          className="h-[36px] px-4 rounded-full bg-blue-50 hover:bg-blue-100 text-[#1877F2] text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer self-start sm:self-auto shrink-0"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>+ Add Attribute</span>
        </button>
      </div>

      {/* Attributes Content */}
      {attributes.length === 0 ? (
        <div className="py-6 px-4 bg-[#F9FAFB] rounded-[5px] border border-dashed border-gray-300 text-center space-y-2">
          <p className="text-xs sm:text-sm text-gray-500 font-medium">
            No attributes assigned. This product will be created as a standard standalone item without custom options.
          </p>
          <button
            type="button"
            onClick={handleAddAttributeGroup}
            className="text-xs font-bold text-[#1877F2] hover:underline cursor-pointer inline-flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" /> Assign an Attribute (e.g. Size or Color)
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {attributes.map((group, groupIdx) => {
            const definition = availableAttributes.find((a) => a.id === group.attributeId);
            const availableValues = definition ? definition.values : [];

            return (
              <div
                key={groupIdx}
                className="bg-[#F9FAFB] border border-[#E2E8F0] rounded-[6px] p-4 space-y-3"
              >
                {/* Header Row: Attribute Selector and Remove */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex-1 max-w-sm">
                    <label className="block text-xs font-bold text-[#4D4D4D] mb-1">
                      Attribute Set / Name
                    </label>
                    <select
                      value={group.attributeId}
                      onChange={(e) => handleSelectAttributeDefinition(groupIdx, e.target.value)}
                      className="w-full h-[40px] bg-white border border-[#9CA3AF] rounded-[5px] px-3 text-xs sm:text-sm text-[#4D4D4D] font-medium focus:outline-none focus:border-[#1877F2] cursor-pointer"
                    >
                      {availableAttributes.map((attr) => (
                        <option key={attr.id} value={attr.id}>
                          {attr.attributeSetName} ({attr.attributeName})
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleRemoveGroup(groupIdx)}
                    className="p-2 rounded-full hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors cursor-pointer"
                    title="Remove this attribute group"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Values Selector Row */}
                <div className="space-y-1.5 pt-1">
                  <label className="block text-xs font-semibold text-gray-500">
                    Select Available Values for this Product:
                  </label>
                  {availableValues.length === 0 ? (
                    <p className="text-xs text-gray-400 italic">No values defined for this attribute.</p>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {availableValues.map((val) => {
                        const isSelected = group.selectedValues.includes(val.value);
                        return (
                          <button
                            key={val.id}
                            type="button"
                            onClick={() => handleToggleValue(groupIdx, val.value)}
                            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                              isSelected
                                ? 'bg-[#1877F2] text-white shadow-xs'
                                : 'bg-white border border-gray-300 text-[#4D4D4D] hover:bg-gray-100'
                            }`}
                          >
                            {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                            <span>{val.value}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
