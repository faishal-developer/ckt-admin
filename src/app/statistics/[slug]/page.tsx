import { notFound } from "next/navigation";
import { AdminShell } from "@/components/layout/AdminShell";
import { StatisticDetailView } from "@/components/dashboard/StatisticDetailView";
import CustomerEngagementAnalyticsPage from "@/app/analytics/customer-engagement/page";
import StockReportDashboardPage from "@/app/dashboard/stock-report/page";
import CouponAnalyticsDashboardPage from "@/app/dashboard/coupon-analytics/page";
import FreeShippingDashboardPage from "@/app/dashboard/free-shipping/page";
import FlashSaleDashboardPage from "@/app/dashboard/flash-sale/page";
import PackageDiscountDashboardPage from "@/app/dashboard/package-discount/page";
import LoyaltyProgramDashboardPage from "@/app/dashboard/loyalty-program/page";
import FinancialExpenseDashboardPage from "@/app/dashboard/financial-expense/page";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return [
    { slug: "product-view" },
    { slug: "customer-engagement" },
    { slug: "stock" },
    { slug: "coupon" },
    { slug: "free-shipping" },
    { slug: "flash-sale" },
    { slug: "package-discount" },
    { slug: "loyalty-program" },
    { slug: "expanse-report" },
  ];
}

const STATISTIC_DETAILS: Record<
  string,
  {
    title: string;
    subtitle: string;
    metrics: Array<{ label: string; value: string; change: string; positive: boolean }>;
    summaryText: string;
  }
> = {
  "product-view": {
    title: "Product View Analytics",
    subtitle: "Real-time impressions, pageview velocity, and product detail visits.",
    metrics: [
      { label: "Total Product Views", value: "894,320", change: "+18.4%", positive: true },
      { label: "Avg. Duration on Page", value: "2m 45s", change: "+12.1%", positive: true },
      { label: "Bounce Rate", value: "24.6%", change: "-3.2%", positive: true },
    ],
    summaryText:
      "Tracking microcontrollers, dev boards, sensors, and power supplies catalog page interactions. Real-time telemetry detects high-traffic products with low inventory alerts.",
  },
  "customer-engagement": {
    title: "Customer Engagement Metrics",
    subtitle: "Sparkle interactions, session return frequency, and community reviews.",
    metrics: [
      { label: "Active Daily Engagements", value: "45,210", change: "+14.6%", positive: true },
      { label: "Returning User Ratio", value: "64.8%", change: "+5.3%", positive: true },
      { label: "Avg. Review Score", value: "4.8 / 5.0", change: "+0.2%", positive: true },
    ],
    summaryText:
      "Measures user engagement across technical spec datasheets, project tutorials, customer reviews, and interactive schematic downloads.",
  },
  stock: {
    title: "Inventory & Stock Statistics",
    subtitle: "Live warehouse stock, reorder levels, and procurement velocity.",
    metrics: [
      { label: "Total SKUs in Catalog", value: "3,480", change: "+4.2%", positive: true },
      { label: "Low Stock Items", value: "18 SKUs", change: "-6.1%", positive: true },
      { label: "Stock Turnover Rate", value: "8.4x", change: "+11.0%", positive: true },
    ],
    summaryText:
      "Real-time synchronization with central Dhaka electronics warehouse. Automatic procurement triggers dispatched when safety thresholds are breached.",
  },
  coupon: {
    title: "Coupon Performance & Redemption",
    subtitle: "Promo campaigns, voucher conversions, and promotional revenue.",
    metrics: [
      { label: "Coupons Redeemed", value: "12,450", change: "+22.5%", positive: true },
      { label: "Promo Generated Revenue", value: "৳2,480,000", change: "+17.9%", positive: true },
      { label: "Avg. Discount Value", value: "৳210", change: "-1.2%", positive: true },
    ],
    summaryText:
      "Detailed analysis of student discount codes, maker fair vouchers, and first-order introductory offers across all regions.",
  },
  "free-shipping": {
    title: "Free Shipping Campaigns",
    subtitle: "Threshold conversions, courier logistics costs, and regional delivery metrics.",
    metrics: [
      { label: "Free Shipping Orders", value: "8,920", change: "+31.0%", positive: true },
      { label: "Threshold Basket Uplift", value: "+28.4%", change: "+4.5%", positive: true },
      { label: "Avg. Transit Time", value: "24.2 Hrs", change: "-18.5%", positive: true },
    ],
    summaryText:
      "Nationwide free shipping performance across Dhaka, Chittagong, Rajshahi, and Sylhet. Monitored against courier partner SLAs.",
  },
  "flash-sale": {
    title: "Flash Sale Real-time Monitor",
    subtitle: "High-concurrency traffic bursts, stock exhaustion timers, and peak sales.",
    metrics: [
      { label: "Flash Units Sold", value: "15,800", change: "+45.2%", positive: true },
      { label: "Sellout Speed", value: "18m 30s", change: "-25.0%", positive: true },
      { label: "Peak Concurrent Users", value: "12,400", change: "+38.1%", positive: true },
    ],
    summaryText:
      "Monitors real-time flash deal throughput during tech festivals and seasonal sales with zero server latency.",
  },
  "package-discount": {
    title: "Package & Bundle Discounts",
    subtitle: "Maker starter kits, IoT development bundles, and accessory packages.",
    metrics: [
      { label: "Bundles Sold", value: "4,620", change: "+16.8%", positive: true },
      { label: "Bundle AOV (Average Order Value)", value: "৳4,850", change: "+8.9%", positive: true },
      { label: "Attach Rate", value: "42.1%", change: "+3.4%", positive: true },
    ],
    summaryText:
      "Tracks pre-packaged DIY robotics starter kits, sensor multipacks, and component toolboxes for STEM education and robotics labs.",
  },
  "loyalty-program": {
    title: "Loyalty Program & Reward Coins",
    subtitle: "Points earned, tier elevations, and reward coin redemptions.",
    metrics: [
      { label: "Loyalty Members", value: "68,400", change: "+19.2%", positive: true },
      { label: "Coins Redeemed", value: "1,850,000", change: "+14.0%", positive: true },
      { label: "Repeat Purchase Frequency", value: "3.4x / mo", change: "+12.5%", positive: true },
    ],
    summaryText:
      "Rewarding repeat makers, university labs, and enterprise engineering accounts with cashback coins and priority hardware support.",
  },
  "expanse-report": {
    title: "Expanse & Operating Cost Report",
    subtitle: "Operational expenditures, packaging costs, and gateway fees.",
    metrics: [
      { label: "Operating Expenditure", value: "৳1,120,400", change: "-4.2%", positive: true },
      { label: "Packaging & Logistics", value: "৳340,500", change: "-2.1%", positive: true },
      { label: "Gateway Fee Efficiency", value: "1.45%", change: "-0.15%", positive: true },
    ],
    summaryText:
      "Consolidated financial reporting on packaging materials, anti-static component bags, logistics transit insurance, and MFS payment gateway overhead.",
  },
};

export default async function StatisticsSlugPage({ params }: PageProps) {
  const { slug } = await params;

  if (slug === "search-result" || slug === "customer-action" || slug === "product-analytics") {
    notFound();
  }

  if (slug === "customer-engagement") {
    return <CustomerEngagementAnalyticsPage />;
  }

  if (slug === "stock") {
    return <StockReportDashboardPage />;
  }

  if (slug === "coupon") {
    return <CouponAnalyticsDashboardPage />;
  }

  if (slug === "free-shipping") {
    return <FreeShippingDashboardPage />;
  }

  if (slug === "flash-sale") {
    return <FlashSaleDashboardPage />;
  }

  if (slug === "package-discount") {
    return <PackageDiscountDashboardPage />;
  }

  if (slug === "loyalty-program") {
    return <LoyaltyProgramDashboardPage />;
  }

  if (slug === "expanse-report") {
    return <FinancialExpenseDashboardPage />;
  }

  const detail = STATISTIC_DETAILS[slug] || {
    title: `${slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())} Statistics`,
    subtitle: `Detailed analytics and telemetry report for ${slug}.`,
    metrics: [
      { label: "Current Volume", value: "42,100", change: "+8.5%", positive: true },
      { label: "Efficiency Index", value: "94.2%", change: "+1.4%", positive: true },
      { label: "Active Accounts", value: "1,240", change: "+5.1%", positive: true },
    ],
    summaryText: `Real-time data feeds for ${slug} are streaming normally.`,
  };

  return (
    <AdminShell>
      <StatisticDetailView
        title={detail.title}
        subtitle={detail.subtitle}
        category="Statistics"
        metrics={detail.metrics}
        summaryText={detail.summaryText}
      />
    </AdminShell>
  );
}
