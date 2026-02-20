"use client";

import { TopNav } from "./TopNav";
import { BottomBar } from "./BottomBar";

/**
 * Persistent app shell — TopNav and BottomBar live here in the layout
 * so they never unmount or re-animate on page transitions.
 * Only the page content (children) swaps.
 */
export function ShellLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col h-screen w-full bg-background-elevated overflow-hidden">
      <TopNav />
      {children}
      <BottomBar />
    </div>
  );
}
