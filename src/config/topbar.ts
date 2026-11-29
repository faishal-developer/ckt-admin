import {
  TopBarTab,
  QuickAddAction,
  OmnichannelChannel,
  DatePresetItem,
} from "@/types/topbar";

export const TOPBAR_TABS: TopBarTab[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    href: "/",
    width: "w-[150px]",
  },
  {
    id: "blog-panel",
    label: "Blog Panel",
    href: "/blog-panel",
    width: "w-[125px]",
    badgeCount: 13,
  },
  {
    id: "pos",
    label: "POS",
    href: "/pos",
    width: "w-[125px]",
  },
  {
    id: "transactions",
    label: "Transactions",
    href: "/transactions",
    width: "w-[150px]",
  },
];

export const QUICK_ADD_ACTIONS: QuickAddAction[] = [
  {
    id: "add-product",
    label: "Add Product",
    href: "/products",
    description: "Create a new catalog SKU with pricing and inventory",
  },
  {
    id: "create-order",
    label: "Create Order",
    href: "/orders",
    description: "Generate a custom manual or wholesale invoice",
  },
  {
    id: "new-blog-post",
    label: "New Blog Post",
    href: "/blog-panel",
    description: "Publish tutorials, technical guides, or notices",
  },
  {
    id: "add-coupon",
    label: "Add Coupon",
    href: "/statistics/coupon",
    description: "Issue a discount promo code or cashback voucher",
  },
];

export const OMNICHANNEL_CHANNELS: OmnichannelChannel[] = [
  { id: "live-chat", label: "Live Chat", badgeCount: 17, url: "#live-chat" },
  { id: "gmail", label: "Gmail", url: "https://mail.google.com" },
  { id: "facebook", label: "Facebook", badgeCount: 7, url: "https://facebook.com" },
  { id: "customers", label: "Customers", url: "/statistics/customer-engagement" },
  { id: "instagram", label: "Instagram", url: "https://instagram.com" },
  { id: "messenger", label: "Messenger", badgeCount: 8, url: "https://messenger.com" },
  { id: "whatsapp", label: "WhatsApp", badgeCount: 6, url: "https://whatsapp.com" },
  { id: "imo", label: "IMO", url: "https://imo.im" },
  { id: "telegram", label: "Telegram", url: "https://t.me" },
  { id: "youtube", label: "YouTube", url: "https://youtube.com" },
  { id: "xtwitter", label: "X (Twitter)", url: "https://x.com" },
  { id: "tiktok", label: "TikTok", url: "https://tiktok.com" },
  { id: "linkedin", label: "LinkedIn", url: "https://linkedin.com" },
];

export const DATE_PRESETS: DatePresetItem[] = [
  { id: "today", label: "Today" },
  { id: "yesterday", label: "Yesterday" },
  { id: "last_week", label: "Last Week" },
  { id: "last_month", label: "Last Month" },
];
