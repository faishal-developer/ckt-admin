'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Search, Trash2, Package, Tag, Loader2 } from 'lucide-react';
import { FlashSaleItemForm, FlashDiscountType } from './types';
import { INITIAL_MOCK_CATEGORIES } from '../categories/mockCategories';
import { CategoryItem } from '../categories/types';

interface SearchProductResult {
  id: string;
  code: string;
  title: string;
  sku: string;
  thumbnailUrl?: string;
  unitPriceSnapshot: number;
  discountedUnitPriceSnapshot: number;
  stock: number;
}

interface FlashSaleItemCardProps {
  index: number;
  item: FlashSaleItemForm;
  discountType: FlashDiscountType;
  errors?: { flashPrice?: string; flashStock?: string; target?: string };
  onUpdate: (updated: FlashSaleItemForm) => void;
  onRemove: () => void;
  canRemove: boolean;
}

export const FlashSaleItemCard: React.FC<FlashSaleItemCardProps> = ({
  index,
  item,
  discountType,
  errors,
  onUpdate,
  onRemove,
  canRemove,
}) => {
  const [categories, setCategories] = useState<CategoryItem[]>(INITIAL_MOCK_CATEGORIES);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchProductResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Close search dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Fetch categories on mount
  useEffect(() => {
    let mounted = true;
    async function loadCategories() {
      try {
        const res = await fetch('/api/admin/categories');
        if (res.ok) {
          const data = await res.json();
          if (mounted && data.categories?.length > 0) setCategories(data.categories);
        }
      } catch {
        // Fallback to INITIAL_MOCK_CATEGORIES
      }
    }
    loadCategories();
    return () => { mounted = false; };
  }, []);

  // Debounced product search
  useEffect(() => {
    if (!searchQuery.trim() || item.targetType !== 'PRODUCT') return;
    const timer = setTimeout(async () => {
      setIsSearching(true);
      try {
        const res = await fetch(`/api/admin/products/search?q=${encodeURIComponent(searchQuery)}`);
        if (res.ok) {
          const json = await res.json();
          setSearchResults(json.data || []);
        }
      } catch (err) {
        console.warn('Product search error:', err);
      } finally {
        setIsSearching(false);
        setIsSearchOpen(true);
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery, item.targetType]);

  const handleSelectProduct = (p: SearchProductResult) => {
    onUpdate({
      ...item,
      productId: p.id,
      categoryId: undefined,
      targetLabel: p.title,
      targetSku: p.sku,
      targetThumbnail: p.thumbnailUrl,
      currentPrice: p.discountedUnitPriceSnapshot || p.unitPriceSnapshot || 100,
      currentStock: p.stock ?? 50,
      flashPrice: '',
    });
    setSearchQuery('');
    setIsSearchOpen(false);
  };

  const handleSelectCategory = (catId: string) => {
    const cat = categories.find((c) => c.id === catId);
    onUpdate({
      ...item,
      targetType: 'CATEGORY',
      categoryId: catId,
      productId: undefined,
      targetLabel: cat?.name || 'Category',
      targetSku: undefined,
      targetThumbnail: undefined,
      currentPrice: 1000,
      currentStock: 100,
      flashPrice: '',
    });
  };

  const handleSwitchTargetType = (type: 'PRODUCT' | 'CATEGORY') => {
    if (type === item.targetType) return;
    onUpdate({
      ...item,
      targetType: type,
      productId: undefined,
      categoryId: undefined,
      targetLabel: '',
      targetSku: undefined,
      targetThumbnail: undefined,
      currentPrice: type === 'PRODUCT' ? 0 : 1000,
      currentStock: 0,
      flashPrice: '',
    });
  };

  const currentPrice = item.currentPrice || 0;
  const flashPriceNum = typeof item.flashPrice === 'number' ? item.flashPrice : 0;
  const savings = currentPrice > 0 && flashPriceNum > 0 && flashPriceNum < currentPrice
    ? currentPrice - flashPriceNum
    : 0;
  const savingsPct = currentPrice > 0 && savings > 0 ? Math.round((savings / currentPrice) * 100) : 0;

  return (
    <div className="bg-white border border-[#1877F2] rounded-[10px] p-5 shadow-sm space-y-4">
      {/* Top Bar of Item Card */}
      <div className="flex items-center justify-between pb-2 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-[#1877F2] text-white text-xs font-bold flex items-center justify-center">
            {index + 1}
          </span>
          <span className="text-sm font-bold text-[#4D4D4D]">
            Flash Item {index + 1}: {item.targetLabel || 'No target selected'}
          </span>
        </div>
        {canRemove && (
          <button
            type="button"
            onClick={onRemove}
            className="flex items-center gap-1 text-xs text-red-500 hover:text-red-700 font-semibold transition-colors cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Remove</span>
          </button>
        )}
      </div>

      {/* Row 1: Target Type & Target Selector */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-sm font-semibold text-[#4D4D4D]">
            Products or Category (Only) <span className="text-red-500">*</span>
          </label>
          <div className="flex items-center gap-1 bg-[#F1F4F7] p-0.5 rounded-full text-xs font-semibold">
            <button
              type="button"
              onClick={() => handleSwitchTargetType('PRODUCT')}
              className={`px-3 py-1 rounded-full transition-colors cursor-pointer ${
                item.targetType === 'PRODUCT' ? 'bg-[#1877F2] text-white shadow-xs' : 'text-gray-600 hover:text-black'
              }`}
            >
              <span className="flex items-center gap-1"><Package className="w-3 h-3" /> Product</span>
            </button>
            <button
              type="button"
              onClick={() => handleSwitchTargetType('CATEGORY')}
              className={`px-3 py-1 rounded-full transition-colors cursor-pointer ${
                item.targetType === 'CATEGORY' ? 'bg-[#1877F2] text-white shadow-xs' : 'text-gray-600 hover:text-black'
              }`}
            >
              <span className="flex items-center gap-1"><Tag className="w-3 h-3" /> Category</span>
            </button>
          </div>
        </div>

        {item.targetType === 'PRODUCT' ? (
          <div className="relative" ref={searchContainerRef}>
            <div className="flex items-center h-[46px] rounded-[5px] bg-[#F9FAFB] border border-[#9CA3AF] px-3 gap-2">
              <Search className="w-4 h-4 text-gray-400 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => searchQuery.trim() && setIsSearchOpen(true)}
                placeholder={item.targetLabel ? `Selected: ${item.targetLabel} (type to change)` : 'Search product by Name, SKU, or ID'}
                className="w-full bg-transparent text-sm text-[#4D4D4D] focus:outline-none"
              />
              {isSearching && <Loader2 className="w-4 h-4 text-[#1877F2] animate-spin shrink-0" />}
            </div>

            {/* Dropdown Results */}
            {isSearchOpen && (
              <div className="absolute left-0 right-0 top-[50px] z-20 bg-white border border-[#9CA3AF] rounded-[5px] shadow-lg max-h-60 overflow-y-auto">
                {searchResults.length === 0 ? (
                  <div className="p-3 text-xs text-gray-500 text-center">
                    {isSearching ? 'Searching...' : 'No products found matching query.'}
                  </div>
                ) : (
                  searchResults.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => handleSelectProduct(p)}
                      className="w-full px-3 py-2 text-left hover:bg-blue-50 flex items-center justify-between border-b border-gray-100 last:border-0 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-2 truncate">
                        <div className="w-8 h-8 rounded bg-gray-100 shrink-0 flex items-center justify-center text-xs text-gray-500 overflow-hidden">
                          {p.thumbnailUrl ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={p.thumbnailUrl} alt={p.title} className="w-full h-full object-cover" />
                          ) : (
                            <Package className="w-4 h-4" />
                          )}
                        </div>
                        <div className="truncate">
                          <p className="text-xs font-semibold text-[#4D4D4D] truncate">{p.title}</p>
                          <p className="text-[10px] text-gray-500">SKU: {p.sku || p.code}</p>
                        </div>
                      </div>
                      <div className="text-right shrink-0 pl-2">
                        <span className="text-xs font-bold text-[#1877F2]">
                          ৳{p.discountedUnitPriceSnapshot || p.unitPriceSnapshot}
                        </span>
                        <span className="block text-[10px] text-gray-400">Stock: {p.stock}</span>
                      </div>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>
        ) : (
          <div>
            <select
              value={item.categoryId || ''}
              onChange={(e) => handleSelectCategory(e.target.value)}
              className="w-full h-[46px] rounded-[5px] bg-[#F9FAFB] border border-[#9CA3AF] px-3 text-sm text-[#4D4D4D] focus:outline-none focus:ring-1 focus:ring-[#1877F2]"
            >
              <option value="">-- Select Category --</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name} ({c.level || 'Category'})</option>
              ))}
            </select>
          </div>
        )}
        {errors?.target && <p className="text-xs text-red-500">{errors.target}</p>}
      </div>

      {/* Row 2: Pricing & Stock Split Grid (4 inputs) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
        {/* Current Price (Read-only) */}
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">Current Price (Tk)</label>
          <input
            type="text"
            readOnly
            value={item.currentPrice ? `৳${item.currentPrice}` : '৳0'}
            className="w-full h-[42px] rounded-[5px] bg-gray-100 border border-gray-300 px-3 text-sm font-semibold text-gray-700 select-none cursor-not-allowed"
          />
        </div>

        {/* Current Stock (Read-only) */}
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">Current Stock</label>
          <input
            type="text"
            readOnly
            value={item.currentStock ?? 0}
            className="w-full h-[42px] rounded-[5px] bg-gray-100 border border-gray-300 px-3 text-sm font-semibold text-gray-700 select-none cursor-not-allowed"
          />
        </div>

        {/* Flash Price * (Strictly < Current Price) */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="block text-xs font-semibold text-[#1877F2]">Flash Price *</label>
            {savings > 0 && <span className="text-[10px] text-green-600 font-bold">-{savingsPct}%</span>}
          </div>
          <input
            type="number"
            min="0"
            step="1"
            value={item.flashPrice}
            onChange={(e) => onUpdate({ ...item, flashPrice: e.target.value === '' ? '' : Number(e.target.value) })}
            placeholder={discountType === 'PERCENTAGE' ? 'e.g. 20 (%)' : 'e.g. 420'}
            className={`w-full h-[42px] rounded-[5px] bg-[#F9FAFB] border px-3 text-sm font-bold text-[#1877F2] focus:outline-none focus:bg-white focus:ring-1 focus:ring-[#1877F2] ${
              errors?.flashPrice ? 'border-red-500' : 'border-[#9CA3AF]'
            }`}
          />
          {errors?.flashPrice && <p className="text-[10px] text-red-500 mt-0.5 leading-tight">{errors.flashPrice}</p>}
        </div>

        {/* Flash Stock */}
        <div>
          <label className="block text-xs font-semibold text-[#4D4D4D] mb-1">Flash Stock</label>
          <input
            type="number"
            min="1"
            value={item.flashStock}
            onChange={(e) => onUpdate({ ...item, flashStock: e.target.value === '' ? '' : Number(e.target.value) })}
            placeholder={item.currentStock ? `${Math.min(item.currentStock, 50)}` : '50'}
            className={`w-full h-[42px] rounded-[5px] bg-[#F9FAFB] border px-3 text-sm text-[#4D4D4D] focus:outline-none focus:bg-white focus:ring-1 focus:ring-[#1877F2] ${
              errors?.flashStock ? 'border-red-500' : 'border-[#9CA3AF]'
            }`}
          />
          {errors?.flashStock && <p className="text-[10px] text-red-500 mt-0.5 leading-tight">{errors.flashStock}</p>}
        </div>
      </div>

      {/* Row 3: Per Customer Limit */}
      <div className="flex items-center gap-3 pt-1">
        <label className="text-xs font-semibold text-[#4D4D4D] whitespace-nowrap">Per Customer Limit:</label>
        <input
          type="number"
          min="1"
          max="100"
          value={item.perCustomerLimit}
          onChange={(e) => onUpdate({ ...item, perCustomerLimit: e.target.value === '' ? '' : Number(e.target.value) })}
          placeholder="Unlimited (e.g. 2)"
          className="w-36 h-[38px] rounded-[5px] bg-[#F9FAFB] border border-[#9CA3AF] px-3 text-xs text-[#4D4D4D] focus:outline-none focus:bg-white focus:ring-1 focus:ring-[#1877F2]"
        />
        <span className="text-[11px] text-gray-500">Max units a customer can purchase at Flash Price</span>
      </div>
    </div>
  );
};
