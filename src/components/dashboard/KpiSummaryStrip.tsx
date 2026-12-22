"use client";

import React from "react";
import Link from "next/link";
import {
  ShoppingCart,
  Truck,
  TrendingUp,
  FileText,
  ArrowDownRight,
  ArrowUpRight,
} from "lucide-react";
import { KpiStripConfig, KpiMetricItem } from "@/types/dashboard";
import { MiniSparkline } from "@/components/dashboard/MiniSparkline";

interface KpiSummaryStripProps {
  config: KpiStripConfig;
}

export const KpiSummaryStrip: React.FC<KpiSummaryStripProps> = ({ config }) => {
  const isBlueTheme = config.theme === "blue";

  const renderIcon = () => {
    switch (config.iconName) {
      case "shopping-cart":
        return <ShoppingCart className="size-4 text-[#4D4D4D]" />;
      case "truck":
        return <Truck className="size-4 text-[#4D4D4D]" />;
      case "trending-up":
        return <TrendingUp className="size-4 text-[#4D4D4D]" />;
      case "file-text":
        return <FileText className="size-4 text-[#4D4D4D]" />;
      default:
        return <TrendingUp className="size-4 text-[#4D4D4D]" />;
    }
  };

  return (
    <div
      className={`w-full min-h-[130px] rounded-[5px] p-3.5 flex flex-wrap lg:flex-nowrap items-center justify-between gap-3.5 transition-all ${
        isBlueTheme
          ? "bg-[#1877F2] text-white shadow-md"
          : "bg-white text-[#4D4D4D] shadow-[0_2px_8px_rgba(0,0,0,0.06)]"
      }`}
    >
      {/* Left Column: Icon + Title + Sparkline */}
      <div className="w-full lg:w-[210px] shrink-0 flex flex-col justify-between h-[100px] pr-2">
        <div className="flex items-center gap-2.5">
          <div className="w-[35px] h-[35px] rounded-full bg-[#F1F4F7] flex items-center justify-center shrink-0 shadow-2xs">
            {renderIcon()}
          </div>
          <h2
            className={`text-lg font-bold underline underline-offset-4 tracking-tight ${
              isBlueTheme ? "text-white" : "text-[#4D4D4D]"
            }`}
          >
            {config.title}
          </h2>
        </div>

        {/* Mini Sparkline Chart */}
        <div className="mt-1">
          <MiniSparkline
            data={config.sparklineData}
            strokeColor={config.sparklineColor}
            theme={config.theme}
          />
        </div>
      </div>

      {/* 4 Metric Sub-Cards Grid */}
      <div className="flex-1 grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {config.metrics.map((metric: KpiMetricItem) => {
          const isUp = metric.trend === "up";
          const trendColor = metric.trendColor || (isUp ? "#22B573" : "#F15A24");
          const isOutlined = metric.pillVariant === "outlined";
          const cardContent = (
            <>
              {/* Top Row: Metric Label & Percentage Trend */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#4D4D4D] truncate">
                  {metric.label}
                </span>
                <div
                  className="flex items-center gap-0.5 text-[11px] font-bold"
                  style={{ color: trendColor }}
                >
                  {isUp ? (
                    <ArrowUpRight className="size-3.5" />
                  ) : (
                    <ArrowDownRight className="size-3.5" />
                  )}
                  <span>{metric.percentage}</span>
                </div>
              </div>

              {/* Bottom Row: Pill Badge & Amount Readout */}
              <div className="flex items-end justify-between gap-1 mt-1">
                {isOutlined ? (
                  <div
                    className="w-[88px] h-[36px] rounded-full flex items-center justify-center font-bold text-base transition-colors"
                    style={{
                      border: `1.5px solid ${trendColor}`,
                      color: trendColor,
                      backgroundColor: "transparent",
                    }}
                  >
                    {metric.count}
                  </div>
                ) : (
                  <div
                    className="w-[88px] h-[36px] rounded-full text-white font-bold text-base flex items-center justify-center shadow-xs transition-colors"
                    style={{ backgroundColor: trendColor }}
                  >
                    {metric.count}
                  </div>
                )}

                <div
                  className="text-[11px] font-bold text-right"
                  style={{ color: metric.amountColor || trendColor }}
                >
                  {metric.amount}
                </div>
              </div>
            </>
          );

          if (metric.href) {
            return (
              <Link
                key={metric.id}
                href={metric.href}
                title={`View ${metric.label} orders`}
                className="h-[100px] rounded-[10px] bg-[#F1F4F7] p-3 flex flex-col justify-between shadow-2xs hover:shadow-md hover:bg-white transition-all cursor-pointer"
              >
                {cardContent}
              </Link>
            );
          }

          return (
            <div
              key={metric.id}
              className="h-[100px] rounded-[10px] bg-[#F1F4F7] p-3 flex flex-col justify-between shadow-2xs hover:shadow-xs transition-shadow"
            >
              {cardContent}
            </div>
          );
        })}
      </div>
    </div>
  );
};
