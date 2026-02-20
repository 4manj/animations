"use client";
import svgPaths from "@/lib/svg-paths";

export function AccountInfo() {
  return (
    <div className="w-full px-9">
      <div className="flex gap-6 items-start">
        {/* Account name + edit */}
        <div className="flex gap-2 items-center">
          {/* Avatar */}
          <div className="relative shrink-0 size-10">
            <div className="absolute bg-accent-pink/24 flex items-center justify-center left-0 overflow-clip p-2.5 rounded-full top-0 w-10">
              <span className="font-['Inter',sans-serif] text-text-secondary text-[var(--text-sm)] tracking-[-0.2px]" style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}>
                M
              </span>
            </div>
          </div>
          <div className="flex flex-col items-start">
            <span className="font-['Inter',sans-serif] text-foreground text-[var(--text-base)] tracking-[-0.3px]" style={{ fontFeatureSettings: "'calt' 0, 'liga' 0" }}>
              Main Account
            </span>
            <div className="flex gap-1 items-center">
              <span className="font-['Inter',sans-serif] text-text-secondary text-[var(--text-xs)]" style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}>
                Edit
              </span>
              <div className="shrink-0 size-4">
                <svg className="block size-full" fill="none" viewBox="0 0 16 16">
                  <path d={svgPaths.p959bc80} fill="var(--text-tertiary)" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Chain addresses */}
        <div className="flex flex-1 gap-4 items-center py-0.5">
          <ChainAddress chainIcon="solana" address="3nfr..fecg" />
          <ChainAddress chainIcon="ethereum" address="0x6bD0...0901" />
        </div>

        {/* Action buttons */}
        <div className="flex gap-2 h-8 items-center">
          <ActionButton icon={svgPaths.p25c70100} label="Deposit" />
          <ActionButton icon={svgPaths.p1bca5470} label="Withdraw" />
          <ActionButton icon={svgPaths.pbea1480} label="Swap" />
        </div>
      </div>
    </div>
  );
}

function ChainAddress({ chainIcon, address }: { chainIcon: string; address: string }) {
  return (
    <div className="flex gap-1 items-center">
      <div className="relative shrink-0 size-5">
        {chainIcon === "solana" ? (
          <div className="absolute inset-0 bg-black rounded-full overflow-clip">
            <div className="absolute inset-[10%]">
              <svg className="block size-full" fill="none" viewBox="0 0 16 16">
                <path d={svgPaths.p25c1a000} fill="url(#sol_grad)" />
                <path d={svgPaths.p97ee140} fill="url(#sol_grad2)" />
                <path d={svgPaths.p38b71d80} fill="url(#sol_grad3)" />
                <defs>
                  <linearGradient id="sol_grad" x1="13" x2="-13" y1="-32" y2="-20" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#00FFA3" /><stop offset="1" stopColor="#DC1FFF" />
                  </linearGradient>
                  <linearGradient id="sol_grad2" x1="10" x2="-16" y1="-8" y2="4" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#00FFA3" /><stop offset="1" stopColor="#DC1FFF" />
                  </linearGradient>
                  <linearGradient id="sol_grad3" x1="11.5" x2="4.4" y1="1" y2="14.4" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#00FFA3" /><stop offset="1" stopColor="#DC1FFF" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        ) : (
          <div className="absolute inset-0 bg-[#597bea] rounded-full overflow-clip">
            <div className="absolute inset-[10%_26.25%]">
              <svg className="block size-full" fill="none" viewBox="0 0 9.5 16">
                <path d={svgPaths.p18ff900} fill="#B7C5F2" />
                <path d={svgPaths.pe4ccc00} fill="#F7F7F7" />
                <path d={svgPaths.p13e84300} fill="#B7C5F2" />
                <path d={svgPaths.pd2fa280} fill="#F7F7F7" />
                <path d={svgPaths.p277b3d90} fill="#7893EE" />
                <path d={svgPaths.p2c52ff80} fill="#B7C5F2" />
              </svg>
            </div>
          </div>
        )}
      </div>
      <span className="font-['Inter',sans-serif] text-foreground text-[var(--text-sm)] tracking-[-0.2px]" style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}>
        {address}
      </span>
      <div className="shrink-0 size-4 cursor-pointer hover:opacity-80">
        <svg className="block size-full" fill="none" viewBox="0 0 16 16">
          <path d={svgPaths.p229ebf00} fill="var(--text-tertiary)" />
        </svg>
      </div>
    </div>
  );
}

function ActionButton({ icon, label }: { icon: string; label: string }) {
  return (
    <div className="bg-background-elevated relative rounded-md shrink-0 cursor-pointer hover:bg-background-subtle transition-colors">
      <div className="flex gap-1 items-center justify-center overflow-clip p-2 rounded-[inherit]">
        <div className="shrink-0 size-5">
          <svg className="block size-full" fill="none" viewBox="0 0 20 20">
            <path d={icon} fill="var(--text-secondary)" />
          </svg>
        </div>
        <div className="flex items-center justify-center px-1">
          <span className="font-['Inter',sans-serif] text-text-secondary text-[var(--text-sm)] tracking-[-0.2px]" style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}>
            {label}
          </span>
        </div>
      </div>
      <div className="absolute border border-border inset-0 pointer-events-none rounded-md shadow-elevation-sm" />
    </div>
  );
}