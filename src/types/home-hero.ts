export interface AdminHeroBanner {
  id: string;
  title: string;
  imageUrl: string;
  link: string;
  ctaText?: string;
  openInNewTab: boolean;
  sortOrder: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AdminHeroVideo {
  id: string;
  title: string;
  youtubeUrl: string;
  youtubeId: string;
  thumbnailUrl: string;
  customThumbnailUrl?: string;
  useCustomThumbnail: boolean;
  sortOrder: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface HomeHeroAdminResponse {
  banners: AdminHeroBanner[];
  videos: AdminHeroVideo[];
}

export interface CreateHeroBannerDto {
  title?: string;
  imageUrl: string;
  link?: string;
  ctaText?: string;
  openInNewTab?: boolean;
  isActive?: boolean;
}

export interface UpdateHeroBannerDto {
  title?: string;
  imageUrl?: string;
  link?: string;
  ctaText?: string;
  openInNewTab?: boolean;
  isActive?: boolean;
}

export interface CreateHeroVideoDto {
  title: string;
  youtubeUrl: string;
  customThumbnailUrl?: string;
  useCustomThumbnail?: boolean;
  isActive?: boolean;
}

export interface UpdateHeroVideoDto {
  title?: string;
  youtubeUrl?: string;
  customThumbnailUrl?: string;
  useCustomThumbnail?: boolean;
  isActive?: boolean;
}

export interface ReorderHeroItemsDto {
  ids: string[];
}
