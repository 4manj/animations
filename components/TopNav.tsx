"use client";
import { useState } from "react";
import svgPaths from "@/lib/svg-paths";
import { WalletDropdown } from "./WalletDropdown";

const navTabs = ["Trade", "Agents", "Portfolio"] as const;

export function TopNav() {
  const activeTab = "Portfolio";
  const [walletOpen, setWalletOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background-elevated flex h-[60px] items-center justify-between px-6 py-4 border-b border-border w-full">
      {/* Logo */}
      <div className="flex gap-1 items-center min-w-[200px] shrink-0">
        <div className="h-[22px] w-[20px] shrink-0">
          <svg className="block size-full" fill="none" viewBox="0 0 20 22">
            <path d={svgPaths.p155a78f0} fill="url(#suzi_grad_nav)" />
            <defs>
              <linearGradient id="suzi_grad_nav" x1="10.96" x2="4.81" y1="9.15" y2="20.77" gradientUnits="userSpaceOnUse">
                <stop stopColor="var(--accent-pink)" />
                <stop offset="1" stopColor="var(--accent-pink-light)" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <span className="font-['Instrument_Serif',serif] text-foreground text-[var(--text-logo)] tracking-[1px] leading-none">
          suzi
        </span>
      </div>

      {/* Center tabs — static pill */}
      <div className="flex justify-center flex-1">
        <div className="relative flex items-center bg-[rgba(255,255,255,0.04)] rounded-xl p-1">
          {navTabs.map((tab) => (
            <div
              key={tab}
              className={`relative flex items-center justify-center px-7 py-2 text-[14px] font-['Inter',sans-serif] tracking-[-0.2px] font-medium rounded-[10px] ${
                activeTab === tab
                  ? "text-foreground bg-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.08)]"
                  : "text-text-tertiary"
              }`}
              style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}
            >
              {tab}
            </div>
          ))}
        </div>
      </div>

      {/* Right actions */}
      <div className="flex gap-4 items-center justify-end min-w-[200px] shrink-0">
        {/* Wallet button + dropdown */}
        <div className="relative">
          <button
            onClick={() => setWalletOpen((v) => !v)}
            className="bg-background-elevated relative rounded-md shrink-0 cursor-pointer"
          >
            <div className="flex gap-0.5 items-center justify-center overflow-clip p-1.5 rounded-[inherit]">
              <div className="shrink-0 size-5">
                <svg className="block size-full" fill="none" viewBox="0 0 20 20">
                  <path d={svgPaths.p3650e380} fill="var(--accent-pink)" />
                </svg>
              </div>
              <div className="flex items-center justify-center px-1">
                <span className="font-['Inter',sans-serif] text-text-secondary text-[var(--text-sm)] tracking-[-0.2px]" style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}>
                  2.879K
                </span>
              </div>
            </div>
            <div className="absolute border border-border inset-0 pointer-events-none rounded-md shadow-elevation-sm" />
          </button>
          <WalletDropdown isOpen={walletOpen} onClose={() => setWalletOpen(false)} />
        </div>
        {/* Avatar + expand */}
        <div className="flex gap-3 items-center">
          <div className="relative rounded-full shrink-0 size-8">
            <div className="absolute inset-0 rounded-full overflow-hidden">
              <img alt="avatar" className="absolute left-0 max-w-none size-full top-0" src={"/assets/6177694e9db74af61eea6b2ba2c61efbd1947775.png"} />
            </div>
          </div>
          <div className="shrink-0 size-5">
            <svg className="block size-full" fill="none" viewBox="0 0 20 20">
              <path d={svgPaths.p3e1fa480} fill="var(--text-tertiary)" />
              <path d={svgPaths.p1edc8680} fill="var(--text-tertiary)" />
            </svg>
          </div>
        </div>
      </div>
    </header>
  );
}
