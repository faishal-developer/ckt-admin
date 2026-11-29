// admin/src/components/products/add-product/ProductTagSection.tsx
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Tag as TagIcon, X, Plus, Check } from 'lucide-react';
import { TagItem } from '@/components/tags/types';
import { INITIAL_MOCK_TAGS } from '@/components/tags/mockTags';

interface ProductTagSectionProps {
  selectedTagIds: string[];
  onChange: (tagIds: string[]) => void;
  selectedCategoryId?: string;
}

export const ProductTagSection: React.FC<ProductTagSectionProps> = ({
  selectedTagIds = [],
  onChange,
  selectedCategoryId,
}) => {
  const [availableTags, setAvailableTags] = useState<TagItem[]>(INITIAL_MOCK_TAGS);
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    let mounted = true;
    async function loadTags() {
      try {
        const params = new URLSearchParams();
        params.set('status', 'active');
        if (selectedCategoryId) params.set('categoryId', selectedCategoryId);

        const res = await fetch(`/api/admin/tags?${params.toString()}`);
        if (res.ok) {
          const json = await res.json();
          if (mounted && json.data) {
            setAvailableTags(json.data);
          }
        }
      } catch {
        // Fallback
      }
    }

    loadTags();
    return () => { mounted = false; };
  }, [selectedCategoryId]);

  const handleToggleTag = (tagId: string) => {
    if (selectedTagIds.includes(tagId)) {
      onChange(selectedTagIds.filter((id) => id !== tagId));
    } else {
      onChange([...selectedTagIds, tagId]);
    }
  };

  const handleCreateInlineTag = async () => {
    if (!query.trim()) return;
    const tagName = query.trim();

    try {
      const res = await fetch('/api/admin/tags', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: tagName, isActive: true, frontView: true }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.tag) {
          setAvailableTags((prev) => [data.tag, ...prev]);
          onChange([...selectedTagIds, data.tag.id]);
          setQuery('');
          setIsOpen(false);
        }
      }
    } catch (err) {
      console.warn('Failed to create inline tag:', err);
    }
  };

  const filteredTags = availableTags.filter((t) =>
    query.trim() ? t.name.toLowerCase().includes(query.toLowerCase().trim()) : true
  );

  const selectedTags = availableTags.filter((t) => selectedTagIds.includes(t.id));

  return (
    <div className="bg-white border border-[#9CA3AF] rounded-[5px] p-4 sm:p-6 space-y-4">
      {/* Section Header */}
      <div className="flex items-center justify-between pb-2 border-b border-gray-100">
        <div>
          <div className="flex items-center gap-2">
            <TagIcon className="w-5 h-5 text-[#1877F2]" />
            <h3 className="text-base sm:text-lg font-bold text-[#4D4D4D]">
              Product Tags (Optional)
            </h3>
          </div>
          <p className="text-xs text-[#9CA3AF] mt-0.5">
            Attach tags to boost product search discoverability and power similar / related product recommendations.
          </p>
        </div>
      </div>

      {/* Selected Tags Pills */}
      {selectedTags.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 pt-1">
          {selectedTags.map((tag) => (
            <span
              key={tag.id}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#1877F2] text-xs font-bold shadow-2xs"
            >
              <span>{tag.name}</span>
              <button
                type="button"
                onClick={() => handleToggleTag(tag.id)}
                className="hover:text-red-500 cursor-pointer"
                title={`Remove ${tag.name}`}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </span>
          ))}
        </div>
      )}

      {/* Search & Select Input with Dropdown */}
      <div ref={dropdownRef} className="relative max-w-lg">
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder="Search or type a new tag name..."
          className="w-full h-[42px] bg-[#F9FAFB] border border-[#9CA3AF] rounded-[5px] px-3.5 text-xs sm:text-sm text-[#4D4D4D] focus:outline-none focus:border-[#1877F2] transition-colors"
        />

        {isOpen && (
          <div className="absolute top-[46px] left-0 w-full bg-white border border-[#9CA3AF] rounded-[6px] shadow-lg py-1 z-30 max-h-56 overflow-y-auto">
            {filteredTags.length > 0 ? (
              filteredTags.map((tag) => {
                const isSelected = selectedTagIds.includes(tag.id);
                return (
                  <button
                    key={tag.id}
                    type="button"
                    onClick={() => {
                      handleToggleTag(tag.id);
                    }}
                    className={`w-full text-left px-3.5 py-2 text-xs sm:text-sm flex items-center justify-between transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-blue-50 text-[#1877F2] font-bold'
                        : 'text-[#4D4D4D] hover:bg-gray-50'
                    }`}
                  >
                    <span>{tag.name}</span>
                    {isSelected && <Check className="w-4 h-4 stroke-[2.5]" />}
                  </button>
                );
              })
            ) : query.trim() ? (
              <div className="p-3 text-center space-y-2">
                <p className="text-xs text-gray-500">No matching tag found for &quot;{query}&quot;</p>
                <button
                  type="button"
                  onClick={handleCreateInlineTag}
                  className="px-3 py-1.5 rounded-full bg-[#1877F2] text-white text-xs font-bold inline-flex items-center gap-1 shadow-xs hover:bg-[#1465cc] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Create tag &quot;{query.trim()}&quot;
                </button>
              </div>
            ) : (
              <p className="p-3 text-xs text-gray-400 text-center">No available tags</p>
            )}
          </div>
        )}
      </div>

      {/* Suggested Quick Pick Tags */}
      <div className="pt-1">
        <span className="text-[11px] font-semibold text-gray-400 block mb-1.5 uppercase tracking-wider">
          Suggested Tags:
        </span>
        <div className="flex flex-wrap gap-1.5">
          {availableTags.slice(0, 8).map((tag) => {
            const isSelected = selectedTagIds.includes(tag.id);
            return (
              <button
                key={tag.id}
                type="button"
                onClick={() => handleToggleTag(tag.id)}
                className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#1877F2] text-white'
                    : 'bg-gray-100 text-[#4D4D4D] hover:bg-gray-200'
                }`}
              >
                {tag.name}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
