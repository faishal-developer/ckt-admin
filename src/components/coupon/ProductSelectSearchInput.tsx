'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Search, X, Check, Loader2 } from 'lucide-react';

export interface SearchProductItem {
  id: string;
  code: string;
  title: string;
  sku: string;
  thumbnailUrl: string;
}

interface ProductSelectSearchInputProps {
  label: string;
  placeholder?: string;
  helperText?: string;
  selectedIds: string[];
  productDetailsCache: Record<string, SearchProductItem>;
  onToggleProduct: (id: string) => void;
  onCacheProducts: (items: SearchProductItem[]) => void;
}

export const ProductSelectSearchInput: React.FC<ProductSelectSearchInputProps> = ({
  label,
  placeholder = 'Search by Name / SKU / ID',
  helperText,
  selectedIds,
  productDetailsCache,
  onToggleProduct,
  onCacheProducts,
}) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchProductItem[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleQueryChange = (val: string) => {
    setQuery(val);
    if (!val.trim()) {
      setResults([]);
    }
  };

  useEffect(() => {
    if (!query.trim()) {
      return;
    }
    const timer = setTimeout(async () => {
      setIsSearching(true);
      try {
        const res = await fetch(`/api/admin/products/search?q=${encodeURIComponent(query)}`);
        if (res.ok) {
          const json = await res.json();
          const items: SearchProductItem[] = json.data || [];
          setResults(items);
          onCacheProducts(items);
        }
      } catch (err) {
        console.warn('Product search failed:', err);
      } finally {
        setIsSearching(false);
        setIsOpen(true);
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [query, onCacheProducts]);

  const displayedResults = query.trim() ? results : [];

  return (
    <div className="space-y-2" ref={containerRef}>
      <label className="block text-sm font-semibold text-[#4D4D4D]">{label}</label>
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => handleQueryChange(e.target.value)}
          onFocus={() => query.trim() && setIsOpen(true)}
          placeholder={placeholder}
          className="w-full h-[50px] rounded-[5px] bg-white border border-[#9CA3AF] pl-4 pr-10 text-sm text-[#4D4D4D] focus:outline-none focus:ring-1 focus:ring-[#1877F2]"
        />
        <div className="absolute right-3.5 top-1/2 -translate-y-1/2">
          {isSearching ? (
            <Loader2 className="w-4 h-4 text-[#1877F2] animate-spin" />
          ) : (
            <Search className="w-4 h-4 text-[#9CA3AF]" />
          )}
        </div>

        {isOpen && displayedResults.length > 0 && (
          <div className="absolute z-20 left-0 right-0 mt-1 max-h-56 overflow-y-auto bg-white border border-[#9CA3AF] rounded-[5px] shadow-lg divide-y divide-gray-100">
            {displayedResults.map((prod) => {
              const isSelected = selectedIds.includes(prod.id);
              return (
                <div
                  key={prod.id}
                  onClick={() => {
                    onToggleProduct(prod.id);
                    setQuery('');
                    setIsOpen(false);
                  }}
                  className={`p-2.5 flex items-center justify-between cursor-pointer hover:bg-[#F9FAFB] transition-colors ${
                    isSelected ? 'bg-blue-50/60' : ''
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded bg-gray-100 border border-gray-200 overflow-hidden shrink-0 flex items-center justify-center text-xs text-gray-500 font-mono">
                      {prod.code}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-gray-800 truncate">{prod.title}</p>
                      <p className="text-[11px] font-mono text-gray-500">SKU: {prod.sku}</p>
                    </div>
                  </div>
                  {isSelected && <Check className="w-4 h-4 text-[#1877F2] shrink-0" />}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {selectedIds.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 pt-1">
          {selectedIds.map((id) => {
            const item = productDetailsCache[id];
            return (
              <span
                key={id}
                className="inline-flex items-center gap-1.5 bg-[#EBF3FE] text-[#1877F2] border border-[#AFD8F0] text-xs px-2.5 py-1 rounded-full font-medium"
              >
                <span>{item ? `${item.title} (${item.code})` : id}</span>
                <button
                  type="button"
                  onClick={() => onToggleProduct(id)}
                  className="text-gray-400 hover:text-red-500 rounded-full"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            );
          })}
        </div>
      )}

      {helperText && <p className="text-xs text-[#9CA3AF]">{helperText}</p>}
    </div>
  );
};
