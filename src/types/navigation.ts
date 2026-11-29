export type NavigationIconName =
  | "chart-bar"
  | "shopping-bag"
  | "pencil-square"
  | "search"
  | "eye"
  | "touch-action"
  | "engagement"
  | "box-archive"
  | "coupon"
  | "truck-shipping"
  | "flash-sale"
  | "package-discount"
  | "award-star"
  | "banknote-cash"
  | "sliders-horizontal"
  | "tag"
  | "star"
  | "help-circle"
  | "message-square"
  | "layers"
  | "chevron-down"
  | "chevron-right"
  | "chevron-left";

export interface NavSubItem {
  id: string;
  label: string;
  href: string;
  icon: NavigationIconName;
  badge?: string | number;
}

export interface NavGroupItem {
  id: string;
  label: string;
  href?: string;
  icon: NavigationIconName;
  count?: number;
  subItems?: NavSubItem[];
  defaultExpanded?: boolean;
}

export interface NavigationSection {
  title?: string;
  items: NavGroupItem[];
}

export interface SidebarState {
  isCollapsed: boolean;
  expandedGroups: Record<string, boolean>;
  searchQuery: string;
}
