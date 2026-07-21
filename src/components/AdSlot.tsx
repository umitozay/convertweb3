"use client";

import React, { useEffect } from 'react';

type AdSlotProps = {
  slotId: string;
  className?: string;
  type?: 'hero' | 'sidebar' | 'in-article';
};

export default function AdSlot({ slotId, className = '', type = 'hero' }: AdSlotProps) {
  // Push ad to AdSense on mount
  useEffect(() => {
    try {
      // @ts-expect-error - adsbygoogle is added by external script
      const adsbygoogle = window.adsbygoogle || [];
      adsbygoogle.push({});
    } catch (e) {
      console.error('AdSense error', e);
    }
  }, []);

  // Determine CLS-safe minimum dimensions based on Ad type
  const getAdStyles = () => {
    switch (type) {
      case 'hero':
        // 728x90 on desktop, 320x100 on mobile
        return "min-h-[100px] md:min-h-[90px] w-full md:w-[728px] mx-auto bg-slate-900/50 border border-slate-800 rounded-lg";
      case 'sidebar':
        // 300x250 or 300x600 sticky
        return "min-h-[250px] lg:min-h-[600px] w-full lg:w-[300px] bg-slate-900/50 border border-slate-800 rounded-lg";
      case 'in-article':
        return "min-h-[250px] w-full bg-slate-900/50 border border-slate-800 rounded-lg my-8";
      default:
        return "min-h-[90px] w-full bg-slate-900/50";
    }
  };

  return (
    <div className={`flex items-center justify-center overflow-hidden ${getAdStyles()} ${className}`} aria-hidden="true">
      <ins
        className="adsbygoogle"
        style={{ display: 'block', width: '100%', height: '100%' }}
        data-ad-client="ca-pub-XXXXXXXXXXXXXXXX" // Replace with real publisher ID
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
      {/* Fallback/Placeholder Text for Dev or AdBlockers to avoid looking broken */}
      <span className="absolute text-slate-700 text-sm font-medium -z-10">Advertisement</span>
    </div>
  );
}
