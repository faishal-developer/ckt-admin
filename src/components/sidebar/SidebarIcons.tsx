import React from "react";
import { NavigationIconName } from "@/types/navigation";

interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
  className?: string;
}

export const BarChartIcon: React.FC<IconProps> = ({ size = 26, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 26 26" fill="none" className={className} {...props}>
    <rect x="3" y="14" width="4.5" height="9" rx="1" stroke="currentColor" strokeWidth="2.5" />
    <rect x="10.75" y="6" width="4.5" height="17" rx="1" stroke="currentColor" strokeWidth="2.5" />
    <rect x="18.5" y="10" width="4.5" height="13" rx="1" stroke="currentColor" strokeWidth="2.5" />
  </svg>
);

export const ShoppingBagIcon: React.FC<IconProps> = ({ size = 24, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} {...props}>
    <path d="M6 2L3 6V20C3 20.53 3.21 21.04 3.59 21.41C3.96 21.79 4.47 22 5 22H19C19.53 22 20.04 21.79 20.41 21.41C20.79 21.04 21 20.53 21 20V6L18 2H6Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M3 6H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M16 10C16 11.06 15.58 12.08 14.83 12.83C14.08 13.58 13.06 14 12 14C10.94 14 9.92 13.58 9.17 12.83C8.42 12.08 8 11.06 8 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const PencilSquareIcon: React.FC<IconProps> = ({ size = 24, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} {...props}>
    <path d="M11 4H4C3.45 4 3 4.45 3 5V20C3 20.55 3.45 21 4 21H19C19.55 21 20 20.55 20 20V13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M18.5 2.5C18.9 2.1 19.44 1.88 20 1.88C20.56 1.88 21.1 2.1 21.5 2.5C21.9 2.9 22.12 3.44 22.12 4C22.12 4.56 21.9 5.1 21.5 5.5L12 15L8 16L9 12L18.5 2.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const SearchIcon: React.FC<IconProps> = ({ size = 20, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} {...props}>
    <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M16.5 16.5L21 21" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

export const EyeIcon: React.FC<IconProps> = ({ size = 20, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} {...props}>
    <path d="M1 12C1 12 5 4 12 4C19 4 23 12 23 12C23 12 19 20 12 20C5 20 1 12 1 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const TouchActionIcon: React.FC<IconProps> = ({ size = 20, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} {...props}>
    <path d="M12 2C10.9 2 10 2.9 10 4V13.5L8.4 12.4C7.7 11.9 6.8 12 6.3 12.6L5.5 13.5L10.3 19.3C10.7 19.8 11.4 20 12 20H17C18.1 20 19 19.1 19 18V8C19 6.9 18.1 6 17 6C16.6 6 16.3 6.1 16 6.3V5C16 3.9 15.1 3 14 3C13.6 3 13.3 3.1 13 3.3V4C13 2.9 12.1 2 12 2Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 2V9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
  </svg>
);

export const EngagementIcon: React.FC<IconProps> = ({ size = 20, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} {...props}>
    <path d="M3 17L9 11L13 15L21 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="9" cy="11" r="2" fill="currentColor" />
    <circle cx="13" cy="15" r="2" fill="currentColor" />
    <circle cx="21" cy="7" r="2" fill="currentColor" />
    <path d="M18 3L19 5L21 6L19 7L18 9L17 7L15 6L17 5L18 3Z" fill="currentColor" />
  </svg>
);

export const BoxArchiveIcon: React.FC<IconProps> = ({ size = 20, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} {...props}>
    <rect x="3" y="4" width="18" height="4" rx="1" stroke="currentColor" strokeWidth="2" />
    <path d="M5 8V19C5 19.55 5.45 20 6 20H18C18.55 20 19 19.55 19 19V8" stroke="currentColor" strokeWidth="2" />
    <path d="M10 12H14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const CouponIcon: React.FC<IconProps> = ({ size = 20, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} {...props}>
    <path
      d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M9 15l6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <circle cx="9.5" cy="9.5" r="1" fill="currentColor" />
    <circle cx="14.5" cy="14.5" r="1" fill="currentColor" />
  </svg>
);

export const TruckShippingIcon: React.FC<IconProps> = ({ size = 20, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} {...props}>
    <rect x="2" y="5" width="12" height="11" rx="1" stroke="currentColor" strokeWidth="2" />
    <path d="M14 9H18L21 12V16H14V9Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <circle cx="6" cy="18" r="2" stroke="currentColor" strokeWidth="2" />
    <circle cx="17" cy="18" r="2" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const FlashSaleIcon: React.FC<IconProps> = ({ size = 20, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} {...props}>
    <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="currentColor" fillOpacity="0.2" />
  </svg>
);

export const PackageDiscountIcon: React.FC<IconProps> = ({ size = 20, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} {...props}>
    <path d="M12 2L21 7V17L12 22L3 17V7L12 2Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M12 22V12M21 7L12 12L3 7" stroke="currentColor" strokeWidth="1.8" />
    <path d="M1 4L4 4M2 9L5 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export const AwardStarIcon: React.FC<IconProps> = ({ size = 20, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} {...props}>
    <circle cx="12" cy="9" r="6" stroke="currentColor" strokeWidth="2" />
    <path d="M12 6.5L13 8.5L15 8.7L13.5 10.1L14 12L12 11L10 12L10.5 10.1L9 8.7L11 8.5L12 6.5Z" fill="currentColor" />
    <path d="M8.5 14L7 21L12 18L17 21L15.5 14" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
  </svg>
);

export const BanknoteCashIcon: React.FC<IconProps> = ({ size = 20, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} {...props}>
    <rect x="2" y="6" width="20" height="12" rx="2" stroke="currentColor" strokeWidth="2" />
    <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
    <path d="M5 10V10.01M19 14V14.01" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

export const SlidersHorizontalIcon: React.FC<IconProps> = ({ size = 20, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} {...props}>
    <line x1="4" y1="21" x2="4" y2="14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="4" y1="10" x2="4" y2="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="12" y1="21" x2="12" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="12" y1="8" x2="12" y2="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="20" y1="21" x2="20" y2="16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="20" y1="12" x2="20" y2="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="1" y1="14" x2="7" y2="14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="9" y1="8" x2="15" y2="8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="17" y1="16" x2="23" y2="16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const TagIcon: React.FC<IconProps> = ({ size = 20, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} {...props}>
    <path d="M20.59 13.41L13.42 20.58C13.2343 20.766 13.0137 20.9135 12.7709 21.0141C12.5281 21.1148 12.2678 21.1666 12.005 21.1666C11.7422 21.1666 11.4819 21.1148 11.2391 21.0141C10.9963 20.9135 10.7757 20.766 10.59 20.58L2 12V2H12L20.59 10.59C20.9625 10.9647 21.1716 11.4716 21.1716 12C21.1716 12.5284 20.9625 13.0353 20.59 13.41Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="7" cy="7" r="1.5" fill="currentColor" />
  </svg>
);

export const StarIcon: React.FC<IconProps> = ({ size = 20, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} {...props}>
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const HelpCircleIcon: React.FC<IconProps> = ({ size = 20, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} {...props}>
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="12" y1="17" x2="12.01" y2="17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const MessageSquareIcon: React.FC<IconProps> = ({ size = 20, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} {...props}>
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ChevronDownIcon: React.FC<IconProps> = ({ size = 16, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 20 10" fill="none" className={className} {...props}>
    <path d="M2 2L10 8L18 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ChevronRightIcon: React.FC<IconProps> = ({ size = 16, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 10 20" fill="none" className={className} {...props}>
    <path d="M2 2L8 10L2 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ChevronLeftIcon: React.FC<IconProps> = ({ size = 14, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 7 15" fill="none" className={className} {...props}>
    <path d="M6 1.5L1.5 7.5L6 13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const LayersIcon: React.FC<IconProps> = ({ size = 20, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} {...props}>
    <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const SidebarIcon: React.FC<{
  name: NavigationIconName;
  size?: number;
  className?: string;
}> = ({ name, size, className }) => {
  switch (name) {
    case "chart-bar": return <BarChartIcon size={size} className={className} />;
    case "shopping-bag": return <ShoppingBagIcon size={size} className={className} />;
    case "pencil-square": return <PencilSquareIcon size={size} className={className} />;
    case "search": return <SearchIcon size={size} className={className} />;
    case "eye": return <EyeIcon size={size} className={className} />;
    case "touch-action": return <TouchActionIcon size={size} className={className} />;
    case "engagement": return <EngagementIcon size={size} className={className} />;
    case "box-archive": return <BoxArchiveIcon size={size} className={className} />;
    case "coupon": return <CouponIcon size={size} className={className} />;
    case "truck-shipping": return <TruckShippingIcon size={size} className={className} />;
    case "flash-sale": return <FlashSaleIcon size={size} className={className} />;
    case "package-discount": return <PackageDiscountIcon size={size} className={className} />;
    case "award-star": return <AwardStarIcon size={size} className={className} />;
    case "banknote-cash": return <BanknoteCashIcon size={size} className={className} />;
    case "sliders-horizontal": return <SlidersHorizontalIcon size={size} className={className} />;
    case "tag": return <TagIcon size={size} className={className} />;
    case "star": return <StarIcon size={size} className={className} />;
    case "help-circle": return <HelpCircleIcon size={size} className={className} />;
    case "message-square": return <MessageSquareIcon size={size} className={className} />;
    case "layers": return <LayersIcon size={size} className={className} />;
    case "chevron-down": return <ChevronDownIcon size={size} className={className} />;
    case "chevron-right": return <ChevronRightIcon size={size} className={className} />;
    case "chevron-left": return <ChevronLeftIcon size={size} className={className} />;
    default: return null;
  }
};
