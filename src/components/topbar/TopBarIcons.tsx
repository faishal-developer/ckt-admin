import React from "react";

interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
  className?: string;
}

export const HomeIcon: React.FC<IconProps> = ({ size = 25, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 26 25" fill="none" className={className} {...props}>
    <path d="M3 10L13 2L23 10V22C23 22.55 22.55 23 22 23H4C3.45 23 3 22.55 3 22V10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M9.5 23V13H16.5V23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const QuickNotesIcon: React.FC<IconProps> = ({ size = 24, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} {...props}>
    <rect x="7" y="3" width="13" height="17" rx="1.5" transform="rotate(8 7 3)" fill="white" fillOpacity="0.5" />
    <rect x="4" y="4" width="13" height="17" rx="1.5" fill="white" stroke="#0C3B79" strokeWidth="1" />
    <line x1="7" y1="8" x2="14" y2="8" stroke="#0C3B79" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="7" y1="12" x2="14" y2="12" stroke="#0C3B79" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="7" y1="16" x2="11" y2="16" stroke="#0C3B79" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export const DashboardGridIcon: React.FC<IconProps> = ({ size = 26, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" className={className} {...props}>
    <rect x="0.5" y="0.5" width="12" height="12" rx="2" fill="currentColor" />
    <rect x="15.5" y="0.5" width="12" height="12" rx="2" fill="currentColor" />
    <rect x="0.5" y="15.5" width="12" height="12" rx="2" fill="currentColor" />
    <rect x="15.5" y="15.5" width="12" height="12" rx="2" fill="currentColor" />
  </svg>
);

export const BlogPanelDocIcon: React.FC<IconProps> = ({ size = 24, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} {...props}>
    <path d="M4 4C4 2.9 4.9 2 6 2H14L20 8V20C20 21.1 19.1 22 18 22H6C4.9 22 4 21.1 4 20V4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <path d="M14 2V8H20" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <line x1="8" y1="13" x2="16" y2="13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <line x1="8" y1="17" x2="14" y2="17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const PlusIcon: React.FC<IconProps> = ({ size = 24, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} {...props}>
    <path d="M12 4V20M4 12H20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

export const PosTerminalIcon: React.FC<IconProps> = ({ size = 27, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 27 30" fill="none" className={className} {...props}>
    <rect x="2" y="2" width="23" height="26" rx="3" stroke="currentColor" strokeWidth="2" />
    <rect x="5.5" y="6" width="16" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
    <circle cx="8" cy="18" r="1.5" fill="currentColor" />
    <circle cx="13.5" cy="18" r="1.5" fill="currentColor" />
    <circle cx="19" cy="18" r="1.5" fill="currentColor" />
    <circle cx="8" cy="23" r="1.5" fill="currentColor" />
    <circle cx="13.5" cy="23" r="1.5" fill="currentColor" />
    <circle cx="19" cy="23" r="1.5" fill="currentColor" />
  </svg>
);

export const TransactionsLedgerIcon: React.FC<IconProps> = ({ size = 28, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 30 30" fill="none" className={className} {...props}>
    <rect x="3" y="3" width="24" height="24" rx="3" stroke="currentColor" strokeWidth="2" />
    <path d="M3 10H27M15 10V27" stroke="currentColor" strokeWidth="2" />
    <path d="M7 16H11M7 21H11M19 16H23M19 21H23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const BellOutlineIcon: React.FC<IconProps> = ({ size = 25, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 25 26" fill="none" className={className} {...props}>
    <path d="M18.5 8.5C18.5 5.2 15.8 2.5 12.5 2.5C9.2 2.5 6.5 5.2 6.5 8.5C6.5 15.5 3.5 17.5 3.5 17.5H21.5C21.5 17.5 18.5 15.5 18.5 8.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M14.23 21.5C13.8 22.25 13.01 22.75 12.1 22.75C11.19 22.75 10.4 22.25 9.97 21.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const SettingsGearIcon: React.FC<IconProps> = ({ size = 25, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 25 25" fill="none" className={className} {...props}>
    <circle cx="12.5" cy="12.5" r="3.5" stroke="currentColor" strokeWidth="2" />
    <path d="M19.4 15A1.65 1.65 0 0 0 19.73 16.82L20.2 17.63A2 2 0 0 1 17.63 20.2L16.82 19.73A1.65 1.65 0 0 0 15 19.4A1.65 1.65 0 0 0 13.75 20.8V21.75A2 2 0 0 1 9.75 21.75V20.8A1.65 1.65 0 0 0 8.5 19.4A1.65 1.65 0 0 0 6.68 19.73L5.87 20.2A2 2 0 0 1 3.3 17.63L3.77 16.82A1.65 1.65 0 0 0 3.44 15A1.65 1.65 0 0 0 2.05 13.75H1.1A2 2 0 0 1 1.1 9.75H2.05A1.65 1.65 0 0 0 3.44 8.5A1.65 1.65 0 0 0 3.11 6.68L2.64 5.87A2 2 0 0 1 5.21 3.3L6.02 3.77A1.65 1.65 0 0 0 7.84 3.44A1.65 1.65 0 0 0 9.09 2.05V1.1A2 2 0 0 1 13.09 1.1V2.05A1.65 1.65 0 0 0 14.34 3.44A1.65 1.65 0 0 0 16.16 3.11L16.97 2.64A2 2 0 0 1 19.54 5.21L19.07 6.02A1.65 1.65 0 0 0 19.4 7.84A1.65 1.65 0 0 0 20.79 9.09H21.74A2 2 0 0 1 21.74 13.09H20.79A1.65 1.65 0 0 0 19.4 14.34" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ReminderClockIcon: React.FC<IconProps> = ({ size = 20, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 22 21" fill="none" className={className} {...props}>
    <circle cx="11" cy="12" r="7.5" stroke="currentColor" strokeWidth="1.8" />
    <path d="M11 8.5V12L13.5 13.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M4.5 4.5L2 7M17.5 4.5L20 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const LiveChatIcon: React.FC<IconProps> = ({ size = 18, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} {...props}>
    <path d="M21 11.5C21 7.36 17.42 4 13 4C8.58 4 5 7.36 5 11.5C5 13.05 5.5 14.49 6.36 15.68L5 20L9.5 18.66C10.57 19.19 11.75 19.5 13 19.5C17.42 19.5 21 16.14 21 11.5Z" fill="#1877F2" />
    <circle cx="9.5" cy="11.5" r="1.2" fill="white" />
    <circle cx="13" cy="11.5" r="1.2" fill="white" />
    <circle cx="16.5" cy="11.5" r="1.2" fill="white" />
  </svg>
);

export const GmailIcon: React.FC<IconProps> = ({ size = 18, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} {...props}>
    <path d="M2 6V18C2 19.1 2.9 20 4 20H6V10.2L12 14.7L18 10.2V20H20C21.1 20 22 19.1 22 18V6C22 4.4 20.2 3.5 18.9 4.4L12 9.6L5.1 4.4C3.8 3.5 2 4.4 2 6Z" fill="#EA4335" />
    <path d="M2 6L12 13.5L22 6H2Z" fill="#C5221F" opacity="0.3" />
  </svg>
);

export const FacebookIcon: React.FC<IconProps> = ({ size = 18, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#1877F2" className={className} {...props}>
    <path d="M24 12C24 5.37 18.63 0 12 0C5.37 0 0 5.37 0 12C0 17.99 4.39 22.95 10.13 23.85V15.47H7.08V12H10.13V9.35C10.13 6.34 11.92 4.68 14.66 4.68C15.97 4.68 17.34 4.91 17.34 4.91V7.86H15.83C14.34 7.86 13.88 8.78 13.88 9.73V12H17.2L16.67 15.47H13.88V23.85C19.61 22.95 24 17.99 24 12Z" />
  </svg>
);

export const CustomersGroupIcon: React.FC<IconProps> = ({ size = 18, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} {...props}>
    <path d="M17 21V19C17 17.9 16.1 17 15 17H9C7.9 17 7 17.9 7 19V21" stroke="#1877F2" strokeWidth="2" strokeLinecap="round" />
    <circle cx="12" cy="11" r="4" stroke="#1877F2" strokeWidth="2" />
    <path d="M20 21V19C20 18.1 19.4 17.3 18.6 17.1M16 7.2C16.8 7.7 17.3 8.8 17.3 10C17.3 11.2 16.8 12.3 16 12.8" stroke="#1877F2" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const InstagramIcon: React.FC<IconProps> = ({ size = 18, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} {...props}>
    <defs>
      <linearGradient id="ig-grad" x1="0" y1="24" x2="24" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FAAD4F" />
        <stop offset="50%" stopColor="#DD2A7B" />
        <stop offset="100%" stopColor="#515BD4" />
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="20" height="20" rx="6" fill="url(#ig-grad)" />
    <circle cx="12" cy="12" r="5" stroke="white" strokeWidth="1.8" fill="none" />
    <circle cx="18" cy="6" r="1.2" fill="white" />
  </svg>
);

export const MessengerIcon: React.FC<IconProps> = ({ size = 18, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} {...props}>
    <defs>
      <linearGradient id="msg-grad" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#0498FA" />
        <stop offset="50%" stopColor="#5C5EFE" />
        <stop offset="100%" stopColor="#F44E90" />
      </linearGradient>
    </defs>
    <path d="M12 2C6.5 2 2 6.2 2 11.4C2 14.3 3.4 16.9 5.7 18.6V22L8.9 20.2C9.9 20.5 10.9 20.7 12 20.7C17.5 20.7 22 16.5 22 11.4C22 6.2 17.5 2 12 2ZM13.2 14.6L10.6 11.8L5.5 14.6L11.1 8.7L13.7 11.5L18.7 8.7L13.2 14.6Z" fill="url(#msg-grad)" />
  </svg>
);

export const WhatsAppIcon: React.FC<IconProps> = ({ size = 18, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#00E510" className={className} {...props}>
    <path d="M12 2C6.48 2 2 6.48 2 12C2 13.85 2.5 15.58 3.38 17.07L2.1 21.8L6.96 20.55C8.42 21.48 10.15 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM16.66 16.03C16.47 16.57 15.7 17.01 15.08 17.15C14.66 17.25 14.11 17.32 12.26 16.55C9.89 15.57 8.37 13.16 8.25 13C8.13 12.84 7.29 11.72 7.29 10.56C7.29 9.4 7.89 8.84 8.12 8.6C8.31 8.4 8.54 8.35 8.73 8.35C8.87 8.35 9.02 8.36 9.15 8.36C9.42 8.37 9.55 8.41 9.73 8.84C9.95 9.37 10.49 10.69 10.55 10.82C10.62 10.96 10.67 11.13 10.58 11.31C10.49 11.5 10.43 11.59 10.29 11.75C10.15 11.91 10 12.03 9.87 12.19C9.72 12.35 9.58 12.51 9.74 12.79C9.9 13.07 10.47 14 11.31 14.75C12.4 15.72 13.29 16.03 13.6 16.16C13.84 16.26 14.07 16.24 14.25 16.03C14.47 15.77 14.74 15.38 15.02 14.99C15.22 14.71 15.47 14.75 15.74 14.85C16.02 14.95 17.51 15.68 17.78 15.82C18.06 15.96 18.25 16.03 18.32 16.15C18.39 16.27 18.39 16.85 16.66 16.03Z" />
  </svg>
);

export const ImoIcon: React.FC<IconProps> = ({ size = 18, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#009DFF" className={className} {...props}>
    <circle cx="12" cy="12" r="10" />
    <circle cx="8" cy="12" r="1.5" fill="white" />
    <circle cx="12" cy="12" r="1.5" fill="white" />
    <circle cx="16" cy="12" r="1.5" fill="white" />
  </svg>
);

export const TelegramIcon: React.FC<IconProps> = ({ size = 18, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#00B0F2" className={className} {...props}>
    <circle cx="12" cy="12" r="11" />
    <path d="M5.5 11.5L18 6.5L15 18L11 14L8.5 16V13L5.5 11.5Z" fill="white" />
  </svg>
);

export const YouTubeIcon: React.FC<IconProps> = ({ size = 18, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#FF0209" className={className} {...props}>
    <rect x="2" y="5" width="20" height="14" rx="4" />
    <path d="M10 9L15 12L10 15V9Z" fill="white" />
  </svg>
);

export const XTwitterIcon: React.FC<IconProps> = ({ size = 18, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#383D38" className={className} {...props}>
    <path d="M18.24 2.25H21.5L14.37 10.4L22.75 21.75H16.18L11.03 14.89L5.13 21.75H1.86L9.49 13.03L1.5 2.25H8.24L12.87 8.52L18.24 2.25ZM17.1 19.75H18.9L7.22 4.13H5.29L17.1 19.75Z" />
  </svg>
);

export const TikTokIcon: React.FC<IconProps> = ({ size = 18, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#000000" className={className} {...props}>
    <path d="M12.5 2V14.5C12.5 16.4 10.9 18 9 18C7.1 18 5.5 16.4 5.5 14.5C5.5 12.6 7.1 11 9 11C9.4 11 9.8 11.1 10.1 11.2V7.7C9.7 7.6 9.4 7.6 9 7.6C5.1 7.6 2 10.7 2 14.5C2 18.4 5.1 21.5 9 21.5C12.9 21.5 16 18.4 16 14.5V8.5C17.5 9.6 19.4 10.2 21.5 10.2V6.8C18.9 6.8 16.8 4.7 16.8 2.1H12.5Z" />
  </svg>
);

export const LinkedInIcon: React.FC<IconProps> = ({ size = 18, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#007EBB" className={className} {...props}>
    <path d="M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3ZM8.5 18H6V10H8.5V18ZM7.2 8.7C6.4 8.7 5.8 8.1 5.8 7.3C5.8 6.5 6.4 5.9 7.2 5.9C8 5.9 8.6 6.5 8.6 7.3C8.6 8.1 8 8.7 7.2 8.7ZM18.5 18H16V13.7C16 12.6 15.6 11.8 14.5 11.8C13.7 11.8 13.2 12.3 13 12.8V18H10.5V10H13V11.1C13.4 10.4 14.2 9.8 15.4 9.8C17.2 9.8 18.5 11 18.5 13.5V18Z" />
  </svg>
);

export const CollapseTrayIcon: React.FC<IconProps> = ({ size = 16, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} {...props}>
    <line x1="2" y1="3" x2="14" y2="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M4 7L8 11L12 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const SearchMagnifierIcon: React.FC<IconProps> = ({ size = 18, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} {...props}>
    <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M13.5 13.5L18 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

export const SocialChannelIcon: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case "live-chat": return <LiveChatIcon />;
    case "gmail": return <GmailIcon />;
    case "facebook": return <FacebookIcon />;
    case "customers": return <CustomersGroupIcon />;
    case "instagram": return <InstagramIcon />;
    case "messenger": return <MessengerIcon />;
    case "whatsapp": return <WhatsAppIcon />;
    case "imo": return <ImoIcon />;
    case "telegram": return <TelegramIcon />;
    case "youtube": return <YouTubeIcon />;
    case "xtwitter": return <XTwitterIcon />;
    case "tiktok": return <TikTokIcon />;
    case "linkedin": return <LinkedInIcon />;
    default: return null;
  }
};
