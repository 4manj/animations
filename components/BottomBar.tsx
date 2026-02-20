"use client";
import svgPaths from "@/lib/svg-paths";

export function BottomBar() {
  return (
    <footer className="sticky bottom-0 z-50 bg-background-elevated flex h-9 items-center justify-between w-full border-t border-border">
      {/* Left section */}
      <div className="flex h-full items-center">
        {/* Status */}
        <div className="bg-background-elevated h-full relative shrink-0">
          <div className="flex h-full items-center justify-center overflow-clip px-3 rounded-[inherit]">
            <div className="flex gap-0.5 items-center overflow-clip pl-1 pr-2 py-1 rounded-[var(--radius-button)]">
              <div className="shrink-0 size-4">
                <svg className="block size-full" fill="none" viewBox="0 0 16 16">
                  <circle cx="8" cy="8" fill="var(--success)" r="3" />
                </svg>
              </div>
              <span className="font-['Inter',sans-serif] text-text-secondary text-[var(--text-xs)]" style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}>
                Online
              </span>
            </div>
          </div>
          <div className="absolute border-r border-border inset-0 pointer-events-none" />
        </div>
        {/* Telegram */}
        <BottomBarItem
          icon={<svg className="block size-full" fill="none" viewBox="0 0 20 20"><path d={svgPaths.p1d570400} fill="var(--accent-blue)" /></svg>}
          label="Connected"
          labelColor="text-accent-blue"
        />
      </div>

      {/* Right section */}
      <div className="flex h-full items-center justify-end">
        <BottomBarItem
          icon={<svg className="block size-full" fill="none" viewBox="0 0 20 20"><path d={svgPaths.p35027f00} fill="var(--text-tertiary)" /></svg>}
          label="Watchlist"
        />
        <BottomBarItem
          icon={<svg className="block size-full" fill="none" viewBox="0 0 20 20"><path d={svgPaths.p35027f00} fill="var(--text-tertiary)" /></svg>}
          label="priority fees"
        />
        {/* Settings group */}
        <div className="bg-background-elevated h-full relative shrink-0">
          <div className="flex gap-3 h-full items-center justify-center overflow-clip px-3 py-1.5 rounded-[inherit]">
            {/* Notification bell */}
            <div className="shrink-0 size-5 relative">
              <svg className="block size-full" fill="none" viewBox="0 0 20 20">
                <path d={svgPaths.p1c2bfd00} fill="var(--text-tertiary)" />
              </svg>
              <div className="absolute -top-0.5 -right-1 size-2 bg-warning rounded-full border border-background-elevated" />
            </div>
            {/* Palette */}
            <div className="shrink-0 size-5">
              <svg className="block size-full" fill="none" viewBox="0 0 20 20"><path d={svgPaths.p12cdb880} fill="var(--text-tertiary)" /></svg>
            </div>
            {/* Settings */}
            <div className="shrink-0 size-5">
              <svg className="block size-full" fill="none" viewBox="0 0 20 20"><path d={svgPaths.p1b713400} fill="var(--text-tertiary)" /></svg>
            </div>
          </div>
          <div className="absolute border-l border-r border-border inset-0 pointer-events-none" />
        </div>
        {/* Language */}
        <BottomBarItem
          icon={<svg className="block size-full" fill="none" viewBox="0 0 20 20"><path d={svgPaths.p1704cc00} stroke="var(--text-tertiary)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" /></svg>}
          label="English"
          suffix={
            <div className="shrink-0 size-5">
              <svg className="block size-full" fill="none" viewBox="0 0 20 20"><path d={svgPaths.p20e8bc80} fill="var(--text-tertiary)" /></svg>
            </div>
          }
        />
        {/* Ticket */}
        <BottomBarItem
          icon={<svg className="block size-full" fill="none" viewBox="0 0 20 20"><path d={svgPaths.p1bb84b80} fill="var(--text-tertiary)" /></svg>}
          label="Raise a ticket"
        />
        {/* Social links */}
        <div className="bg-background-elevated h-full relative shrink-0">
          <div className="flex gap-3 h-full items-center justify-center overflow-clip px-3 py-1.5 rounded-[inherit]">
            <div className="shrink-0 size-5">
              <svg className="block size-full" fill="none" viewBox="0 0 20 20"><path d={svgPaths.p1d570400} fill="var(--text-tertiary)" /></svg>
            </div>
            <div className="shrink-0 size-5">
              <svg className="block size-full" fill="none" viewBox="0 0 20 20"><path d={svgPaths.p23caed00} fill="var(--text-tertiary)" /></svg>
            </div>
            <div className="flex gap-1 items-center pr-0.5">
              <div className="shrink-0 size-5">
                <svg className="block size-full" fill="none" viewBox="0 0 20 20"><path d={svgPaths.p1eb5bc00} fill="var(--text-tertiary)" /></svg>
              </div>
              <span className="font-['Inter',sans-serif] text-text-secondary text-[var(--text-xs)]" style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}>
                Docs
              </span>
            </div>
          </div>
          <div className="absolute border-l border-border inset-0 pointer-events-none" />
        </div>
      </div>
    </footer>
  );
}

function BottomBarItem({
  icon,
  label,
  labelColor = "text-text-secondary",
  suffix,
}: {
  icon: React.ReactNode;
  label: string;
  labelColor?: string;
  suffix?: React.ReactNode;
}) {
  return (
    <div className="bg-background-elevated h-full relative shrink-0 cursor-pointer hover:bg-background-subtle transition-colors">
      <div className="flex gap-1 h-full items-center justify-center overflow-clip px-3 py-1.5 rounded-[inherit]">
        <div className="shrink-0 size-5">{icon}</div>
        <span className={`font-['Inter',sans-serif] ${labelColor} text-[var(--text-xs)] pr-0.5`} style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}>
          {label}
        </span>
        {suffix}
      </div>
      <div className="absolute border-l border-border inset-0 pointer-events-none" />
    </div>
  );
}