export type TopBarTabId = "dashboard" | "blog-panel" | "pos" | "transactions";

export interface TopBarTab {
  id: TopBarTabId;
  label: string;
  href: string;
  width: string;
  badgeCount?: number;
}

export interface QuickAddAction {
  id: string;
  label: string;
  href: string;
  description: string;
}

export type OmnichannelId =
  | "live-chat"
  | "gmail"
  | "facebook"
  | "customers"
  | "instagram"
  | "messenger"
  | "whatsapp"
  | "imo"
  | "telegram"
  | "youtube"
  | "xtwitter"
  | "tiktok"
  | "linkedin";

export interface OmnichannelChannel {
  id: OmnichannelId;
  label: string;
  badgeCount?: number;
  url?: string;
}

export type DateFilterPreset = "today" | "yesterday" | "last_week" | "last_month" | "custom";

export interface DatePresetItem {
  id: DateFilterPreset;
  label: string;
}

export interface CustomDateRange {
  from: string;
  to: string;
}

export interface TopBarFilterState {
  searchQuery: string;
  selectedPreset: DateFilterPreset;
  customDateRange?: CustomDateRange;
  isTiersCollapsed: boolean;
}
