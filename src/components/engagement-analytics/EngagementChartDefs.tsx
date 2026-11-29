import React from "react";

export const EngagementChartDefs: React.FC = () => (
  <defs>
    {/* Glow Filters */}
    <filter id="glow-purple" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="4" stdDeviation="5" floodColor="#8979FF" floodOpacity="0.4" />
    </filter>
    <filter id="glow-coral" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="4" stdDeviation="5" floodColor="#FF928A" floodOpacity="0.4" />
    </filter>
    <filter id="glow-cyan" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="4" stdDeviation="5" floodColor="#3CC3DF" floodOpacity="0.4" />
    </filter>

    {/* Area Vertical Linear Gradients (30% down to 5%) */}
    <linearGradient id="grad-purple" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#8979FF" stopOpacity="0.30" />
      <stop offset="100%" stopColor="#8979FF" stopOpacity="0.05" />
    </linearGradient>
    <linearGradient id="grad-coral" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#FF928A" stopOpacity="0.30" />
      <stop offset="100%" stopColor="#FF928A" stopOpacity="0.05" />
    </linearGradient>
    <linearGradient id="grad-cyan" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#3CC3DF" stopOpacity="0.30" />
      <stop offset="100%" stopColor="#3CC3DF" stopOpacity="0.05" />
    </linearGradient>
  </defs>
);
