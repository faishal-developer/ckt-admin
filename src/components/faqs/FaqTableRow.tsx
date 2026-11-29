// admin/src/components/faqs/FaqTableRow.tsx
'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import {
  Trash2,
  SquarePen,
  EllipsisVertical,
  User,
  Store,
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  Globe,
  Share2,
} from 'lucide-react';
import { FaqItem, FaqStatus, FaqSource } from './types';

interface FaqTableRowProps {
  faq: FaqItem;
  serialNumber: number;
  isSelected?: boolean;
  onToggleSelect?: () => void;
  onEditReply: (faq: FaqItem) => void;
  onDelete: (faq: FaqItem) => void;
  onStatusChange: (id: string, status: FaqStatus) => void;
}

const statusBorderClasses: Record<FaqStatus, string> = {
  PENDING: 'border-[#FF00FF] text-[#FF00FF]',
  APPROVED: 'border-[#22B573] text-[#22B573]',
  ANSWERED: 'border-[#1877F2] text-[#1877F2]',
  ON_HOLD: 'border-[#F59E0B] text-[#F59E0B]',
  CANCEL: 'border-[#4D4D4D] text-[#4D4D4D]',
};

const statusLabels: Record<FaqStatus, string> = {
  PENDING: 'Pending',
  APPROVED: 'Approved',
  ANSWERED: 'Answered',
  ON_HOLD: 'On Hold',
  CANCEL: 'Cancel',
};

const sourceIcons: Record<FaqSource, React.ReactNode> = {
  WEBSITE: <Globe className="w-3 h-3 text-[#1877F2]" />,
  FACEBOOK: <Share2 className="w-3 h-3 text-[#1877F2]" />,
  WHATSAPP: <MessageSquare className="w-3 h-3 text-[#25D366]" />,
  INSTAGRAM: <Share2 className="w-3 h-3 text-[#E1306C]" />,
  ADMIN: <Store className="w-3 h-3 text-[#4D4D4D]" />,
};

export const FaqTableRow: React.FC<FaqTableRowProps> = ({
  faq,
  serialNumber,
  isSelected = false,
  onToggleSelect,
  onEditReply,
  onDelete,
  onStatusChange,
}) => {
  const { product } = faq;
  const [isExpanded, setIsExpanded] = useState(false);
  const [thumbError, setThumbError] = useState(false);
  const [avatarError, setAvatarError] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const formattedDate = useMemo(() => {
    try {
      const d = new Date(faq.createdAt);
      const day = String(d.getDate()).padStart(2, '0');
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const year = d.getFullYear();
      let hours = d.getHours();
      const minutes = String(d.getMinutes()).padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12 || 12;
      return `${day}/${month}/${year}, ${hours}.${minutes} ${ampm}`;
    } catch {
      return faq.createdAt;
    }
  }, [faq.createdAt]);

  const answerIsLong = faq.answer && faq.answer.length > 130;

  return (
    <div
      className={`w-full min-w-[1080px] min-h-[149px] bg-white border border-[#E2E8F0] rounded-[5px] mb-[1px] p-3.5 flex items-start gap-3 transition-all hover:border-[#1877F2]/40 hover:shadow-xs relative ${
        isSelected ? 'bg-blue-50/20 border-[#1877F2]/60' : ''
      }`}
    >
      {/* Col 1 & 2: Selection, Serial & Product Thumbnail (~190px) */}
      <div className="w-[190px] shrink-0 flex items-start gap-3">
        {onToggleSelect && (
          <input
            type="checkbox"
            checked={isSelected}
            onChange={onToggleSelect}
            className="w-[24.5px] h-[25.7px] rounded-[5px] border-[0.5px] border-[#4D4D4D] accent-[#1877F2] cursor-pointer mt-1"
          />
        )}

        <div className="w-[25px] h-[26px] rounded-[5px] bg-[#F1F4F7] text-[#4D4D4D] font-bold text-xs flex items-center justify-center shrink-0 mt-1">
          {serialNumber}
        </div>

        <div className="flex flex-col items-center">
          <div className="w-[69px] h-[69px] rounded-[5px] bg-[#F1F4F7] border border-[#4D4D4D] overflow-hidden relative shrink-0 flex items-center justify-center">
            {product?.thumbnail && !thumbError ? (
              <Image
                src={product.thumbnail}
                alt={product.name}
                fill
                sizes="69px"
                className="object-cover"
                onError={() => setThumbError(true)}
              />
            ) : product ? (
              <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">
                No Img
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center text-[#1877F2] p-1">
                <Store className="w-6 h-6" />
                <span className="text-[9px] font-bold text-gray-500 mt-0.5">FAQ</span>
              </div>
            )}
          </div>
          <span className="text-[11px] font-bold text-[#4D4D4D] mt-1 tracking-tight">
            {product?.code || '#STORE'}
          </span>
        </div>
      </div>

      {/* Col 3: Product Details & Price Pill (w-[300px]) */}
      <div className="w-[300px] shrink-0 px-2 space-y-1">
        {product ? (
          <>
            <h4 className="text-sm font-semibold text-[#4D4D4D] leading-snug line-clamp-2">
              {product.name}
            </h4>
            <p className="text-xs text-[#4D4D4D] truncate">{product.category}</p>
            <p className="text-xs text-[#BFBFBF] truncate">
              SKU: {product.sku} | Stock: {product.stock}
            </p>
            {product.secondaryCategories && product.secondaryCategories.length > 0 && (
              <p className="text-xs text-[#BFBFBF] truncate">
                Category: {product.secondaryCategories.join(', ')}
              </p>
            )}

            {/* Price & Quick-Cycle Pill */}
            <div className="w-[300px] h-[25px] rounded-full bg-[#F1F4F7] px-4 flex items-center justify-between text-xs mt-1.5">
              <div className="flex items-center gap-1.5 font-semibold text-[#4D4D4D]">
                <span>{product.price}</span>
                <span className="text-[#BFBFBF] line-through font-normal">
                  {product.originalPrice}
                </span>
                <span className="text-[#BFBFBF]">৳</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  title="Previous Question"
                  className="text-[#0059FF] hover:opacity-80 cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  title="Next Question"
                  className="text-[#BFBFBF] hover:text-[#0059FF] cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onEditReply(faq)}
                  title="Edit question & reply"
                  className="text-[#4D4D4D] hover:text-[#1877F2] transition-colors ml-1 cursor-pointer"
                >
                  <SquarePen className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-[#1877F2] leading-snug">
              General Store FAQ
            </h4>
            <p className="text-xs text-[#4D4D4D]">Applies to all products &amp; store services</p>
            <p className="text-xs text-[#BFBFBF]">Customer Support &amp; Delivery Policies</p>
            <div className="w-[300px] h-[25px] rounded-full bg-[#F1F4F7] px-4 flex items-center justify-between text-xs text-[#4D4D4D] font-semibold mt-1.5">
              <span>Policy / Store Service</span>
              <button
                type="button"
                onClick={() => onEditReply(faq)}
                title="Edit question & reply"
                className="text-[#4D4D4D] hover:text-[#1877F2] transition-colors cursor-pointer"
              >
                <SquarePen className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Col 4: Question & Answer Thread (flex-1) */}
      <div className="flex-1 px-2 space-y-2">
        {/* Asker Meta Header */}
        <div className="flex items-center gap-2.5">
          <div className="w-[49px] h-[49px] rounded-full border border-[#1877F2] overflow-hidden relative shrink-0 bg-gray-50 flex items-center justify-center">
            {faq.askerAvatar && !avatarError ? (
              <Image
                src={faq.askerAvatar}
                alt={faq.askerName}
                fill
                sizes="49px"
                className="object-cover"
                onError={() => setAvatarError(true)}
              />
            ) : (
              <User className="w-6 h-6 text-[#1877F2]" />
            )}
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm font-semibold text-[#4D4D4D]">
                {faq.askerName}
              </span>
              <span className="text-xs text-[#BFBFBF]">|</span>
              <span className="text-xs text-[#4D4D4D] font-medium">
                {formattedDate}
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gray-100 text-[10px] text-[#4D4D4D] font-semibold">
                {sourceIcons[faq.source]}
                <span>{faq.source}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Question Row */}
        <div className="text-xs text-[#4D4D4D] leading-relaxed pl-1">
          <span className="font-bold text-[#1877F2] mr-1.5">Q ?</span>
          <span>{faq.question}</span>
        </div>

        {/* Answer Row */}
        <div className="text-xs text-[#4D4D4D] leading-relaxed pl-1 pt-0.5">
          <span className="font-bold text-[#4D4D4D] mr-1.5">A</span>
          {faq.answer ? (
            <span>
              {isExpanded || !answerIsLong
                ? faq.answer
                : `${faq.answer.substring(0, 130)}...`}
              {answerIsLong && (
                <button
                  type="button"
                  onClick={() => setIsExpanded((prev) => !prev)}
                  className="text-[#1877F2] font-semibold hover:underline ml-1.5 cursor-pointer"
                >
                  {isExpanded ? 'see less' : 'see more'}
                </button>
              )}
            </span>
          ) : (
            <span className="text-gray-400 italic">
              No reply yet{' '}
              <button
                type="button"
                onClick={() => onEditReply(faq)}
                className="text-[#1877F2] font-semibold not-italic hover:underline ml-2 cursor-pointer"
              >
                + Reply Now
              </button>
            </span>
          )}
        </div>
      </div>

      {/* Col 5: Status Badge (w-[99px]) */}
      <div className="w-[99px] shrink-0 flex items-center justify-center pt-2">
        <div
          className={`w-[99px] h-[29px] rounded-full border bg-white flex items-center justify-center text-xs font-semibold ${
            statusBorderClasses[faq.status]
          }`}
        >
          {statusLabels[faq.status]}
        </div>
      </div>

      {/* Col 6: Action Buttons */}
      <div className="w-[120px] shrink-0 flex items-center justify-end gap-[10px] pt-1.5 relative">
        {/* Delete button */}
        <button
          type="button"
          onClick={() => onDelete(faq)}
          title="Delete this question"
          className="w-[30px] h-[30px] rounded-[5px] bg-[#F1F4F7] hover:bg-red-50 text-[#4D4D4D] hover:text-red-500 flex items-center justify-center transition-colors cursor-pointer"
        >
          <Trash2 className="w-4 h-4" />
        </button>

        {/* Reply / Edit button */}
        <button
          type="button"
          onClick={() => onEditReply(faq)}
          title="Reply or Edit"
          className="w-[30px] h-[30px] rounded-[5px] bg-[#F1F4F7] hover:bg-blue-50 text-[#4D4D4D] hover:text-[#1877F2] flex items-center justify-center transition-colors cursor-pointer"
        >
          <SquarePen className="w-4 h-4" />
        </button>

        {/* More Actions button with menu */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowMenu((prev) => !prev)}
            title="More actions"
            className="w-[30px] h-[30px] rounded-[5px] bg-[#F1F4F7] hover:bg-gray-200 text-[#4D4D4D] flex items-center justify-center transition-colors cursor-pointer"
          >
            <EllipsisVertical className="w-4 h-4" />
          </button>

          {showMenu && (
            <div
              className="absolute right-0 top-8 z-30 w-36 bg-white border border-gray-200 rounded-md shadow-lg py-1 text-xs"
              onMouseLeave={() => setShowMenu(false)}
            >
              <div className="px-2 py-1 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                Change Status
              </div>
              {(['APPROVED', 'ANSWERED', 'PENDING', 'ON_HOLD', 'CANCEL'] as FaqStatus[]).map(
                (st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => {
                      onStatusChange(faq.id, st);
                      setShowMenu(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 hover:bg-gray-50 flex items-center justify-between cursor-pointer ${
                      faq.status === st ? 'font-bold text-[#1877F2]' : 'text-[#4D4D4D]'
                    }`}
                  >
                    <span>{statusLabels[st]}</span>
                    {faq.status === st && <span className="text-[10px]">●</span>}
                  </button>
                )
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
