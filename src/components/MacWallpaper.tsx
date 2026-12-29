import React from 'react';

const MacWallpaper: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden bg-gradient-to-br from-[#0b0f17] via-[#111827] to-[#161b26]">
      {/* Calm Apple Midnight Ambient Glows (low-contrast, eye-friendly) */}
      <div className="absolute -top-40 -left-32 w-[560px] h-[560px] rounded-full bg-[#3b82f6]/12 blur-[140px]" />
      <div className="absolute top-1/3 -right-32 w-[600px] h-[600px] rounded-full bg-[#6366f1]/12 blur-[150px]" />
      <div className="absolute -bottom-40 left-1/3 w-[560px] h-[560px] rounded-full bg-[#0ea5e9]/10 blur-[140px]" />

      {/* Subtle Apple Silk Curves */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full opacity-35"
      >
        <defs>
          <linearGradient id="apple-calm-1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#6366f1" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id="apple-calm-2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        <path
          d="M-120,680 C220,450 560,760 940,480 C1180,300 1360,360 1560,210 L1560,960 L-120,960 Z"
          fill="url(#apple-calm-1)"
        />
        <path
          d="M-100,480 C260,620 620,290 980,520 C1220,670 1380,470 1560,380 L1560,960 L-100,960 Z"
          fill="url(#apple-calm-2)"
        />
      </svg>

      {/* Soft Vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/25" />
    </div>
  );
};

export default MacWallpaper;
