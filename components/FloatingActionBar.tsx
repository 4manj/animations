"use client";
import { AnimatedNumber } from "./AnimatedNumber";

export function FloatingActionBar({ selectedCount = 0, onClose }: { selectedCount?: number; onClose?: () => void }) {
  return (
    <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-40">
      {/* Outer glow */}
      <div className="relative rounded-2xl">
        {/* Pink glow behind */}
        <div className="absolute -inset-4 rounded-3xl bg-accent-pink/8 blur-2xl pointer-events-none" />
        {/* Main bar */}
        <div className="relative backdrop-blur-3xl bg-[rgba(30,14,24,0.94)] border border-accent-pink/20 flex items-center justify-center rounded-2xl overflow-hidden" style={{ WebkitBackdropFilter: "blur(40px)", backdropFilter: "blur(40px)" }}>
          {/* Inner glow overlay */}
          <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_30px_0px_rgba(255,77,169,0.2)]" />

          <div className="flex items-center px-5 py-3.5 gap-5 relative" style={{ fontSize: 14 }}>
            {/* Selection count — rolling number */}
            <AnimatedNumber
              value={selectedCount}
              decimals={0}
              className="font-['Inter',sans-serif] text-foreground text-[28px] tracking-[-0.5px] font-medium min-w-[24px] text-center"
              style={{ fontFeatureSettings: "'calt' 0, 'liga' 0" }}
            />

            {/* Divider */}
            <div className="h-10 w-px bg-accent-pink/20" />

            {/* Stats */}
            <div className="flex gap-5 items-center">
              <div className="flex flex-col items-start justify-center">
                <span className="font-['Inter',sans-serif] text-text-tertiary text-[11px] leading-tight" style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}>
                  Total Value
                </span>
                <span className="font-['Inter',sans-serif] text-foreground text-[14px] tracking-[-0.3px] font-medium" style={{ fontFeatureSettings: "'calt' 0, 'liga' 0" }}>
                  $10.32K
                </span>
              </div>
              <div className="flex flex-col items-start justify-center">
                <span className="font-['Inter',sans-serif] text-text-tertiary text-[11px] leading-tight" style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}>
                  PnL
                </span>
                <span className="font-['Inter',sans-serif] text-success text-[14px] tracking-[-0.3px] font-medium" style={{ fontFeatureSettings: "'calt' 0, 'liga' 0" }}>
                  $32.60(6.8%)
                </span>
              </div>
            </div>

            {/* Divider */}
            <div className="h-10 w-px bg-accent-pink/20" />

            {/* Action buttons */}
            <div className="flex gap-3 items-center">
              <button className="group relative flex items-center justify-center px-5 py-2.5 rounded-xl cursor-pointer transition-all duration-200 hover:scale-[1.03] active:scale-[0.97]">
                <span className="font-['Inter',sans-serif] text-foreground text-[14px] tracking-[-0.2px] font-medium group-hover:text-accent-pink transition-colors duration-200" style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}>
                  Claim Fees
                </span>
                <div className="absolute border border-accent-pink/30 inset-0 pointer-events-none rounded-xl group-hover:border-accent-pink/50 transition-colors duration-200" />
                <div className="absolute inset-0 rounded-xl bg-accent-pink/0 group-hover:bg-accent-pink/8 transition-colors duration-200 pointer-events-none" />
              </button>
              <button className="group relative bg-accent-pink flex items-center justify-center px-5 py-2.5 rounded-xl cursor-pointer transition-all duration-200 hover:scale-[1.03] hover:brightness-110 hover:shadow-[0_0_20px_rgba(255,77,169,0.4)] active:scale-[0.97]">
                <span className="font-['Inter',sans-serif] text-white text-[14px] tracking-[-0.2px] font-medium" style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}>
                  Withdraw
                </span>
              </button>
            </div>

            {/* Close button */}
            <button onClick={onClose} className="shrink-0 size-6 flex items-center justify-center cursor-pointer transition-opacity duration-200 hover:opacity-70 ml-1">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M1 1L13 13M1 13L13 1" stroke="var(--text-tertiary)" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
