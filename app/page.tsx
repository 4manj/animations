"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AccountInfo } from "@/components/AccountInfo";
import { BalanceChart } from "@/components/BalanceChart";
import { AllocationWidget } from "@/components/AllocationWidget";
import { PositionsSection } from "@/components/PositionsSection";
import { FloatingActionBar } from "@/components/FloatingActionBar";

/* ─────────────────────────────────────────────────────────
 * PAGE CONTENT STORYBOARD
 *
 * TopNav and BottomBar are in the layout (never re-animate).
 * Only page content cascades in on navigation / refresh.
 *
 *    0ms   blank — page content not yet visible
 *  100ms   account info fades in + slides down
 *  350ms   balance chart fades in from left
 *  500ms   allocation widget fades in from right
 *  750ms   positions tab bar + filters fade in
 * 1000ms   protocol cards stagger in (150ms each)
 * ───────────────────────────────────────────────────────── */

const TIMING = {
  accountInfo:  100,
  balanceChart: 350,
  allocation:   500,
  positions:    750,
  protocols:    1000,
};

/* Account info */
const ACCOUNT = {
  offsetY: -12,
  spring: { type: "spring" as const, stiffness: 350, damping: 28 },
};

/* Balance chart */
const CHART = {
  offsetX: -24,
  spring: { type: "spring" as const, stiffness: 300, damping: 30 },
};

/* Allocation widget */
const ALLOC = {
  offsetX: 24,
  spring: { type: "spring" as const, stiffness: 300, damping: 30 },
};

/* Positions section */
const POSITIONS = {
  offsetY: 16,
  spring: { type: "spring" as const, stiffness: 350, damping: 28 },
};

/* Floating action bar — smooth ease, no spring jitter */
const FAB = {
  offsetY: 24,
  transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const },
};

export default function Home() {
  const [stage, setStage] = useState(0);
  const [selectedCount, setSelectedCount] = useState(0);
  const clearSelectionRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    setStage(0);
    const timers: NodeJS.Timeout[] = [];

    timers.push(setTimeout(() => setStage(1), TIMING.accountInfo));
    timers.push(setTimeout(() => setStage(2), TIMING.balanceChart));
    timers.push(setTimeout(() => setStage(3), TIMING.allocation));
    timers.push(setTimeout(() => setStage(4), TIMING.positions));
    timers.push(setTimeout(() => setStage(5), TIMING.protocols));

    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <>
      {/* Scrollable main content */}
      <main className="flex-1 overflow-y-auto overflow-x-hidden">
        <div className="flex items-start justify-center w-full">
          <div className="flex flex-col gap-6 items-center max-w-[1120px] min-w-[900px] w-[1120px] py-9 relative border-l border-r border-t border-border">

            {/* Account info — fades in + slides down */}
            <motion.div
              className="w-full"
              initial={{ opacity: 0, y: ACCOUNT.offsetY }}
              animate={{
                opacity: stage >= 1 ? 1 : 0,
                y:       stage >= 1 ? 0 : ACCOUNT.offsetY,
              }}
              transition={ACCOUNT.spring}
            >
              <AccountInfo />
            </motion.div>

            {/* Balance chart + allocation widgets */}
            <div className="w-full px-9">
              <div className="flex items-center p-2.5 w-full">
                <div className="flex items-center h-[260px] w-full">
                  {/* Chart — slides in from left */}
                  <motion.div
                    className="h-full flex-1 min-w-[400px]"
                    initial={{ opacity: 0, x: CHART.offsetX }}
                    animate={{
                      opacity: stage >= 2 ? 1 : 0,
                      x:       stage >= 2 ? 0 : CHART.offsetX,
                    }}
                    transition={CHART.spring}
                  >
                    <BalanceChart />
                  </motion.div>

                  {/* Allocation — slides in from right */}
                  <motion.div
                    className="h-full"
                    initial={{ opacity: 0, x: ALLOC.offsetX }}
                    animate={{
                      opacity: stage >= 3 ? 1 : 0,
                      x:       stage >= 3 ? 0 : ALLOC.offsetX,
                    }}
                    transition={ALLOC.spring}
                  >
                    <AllocationWidget />
                  </motion.div>
                </div>
              </div>
            </div>

            {/* Positions section — slides up */}
            <motion.div
              className="w-full"
              initial={{ opacity: 0, y: POSITIONS.offsetY }}
              animate={{
                opacity: stage >= 4 ? 1 : 0,
                y:       stage >= 4 ? 0 : POSITIONS.offsetY,
              }}
              transition={POSITIONS.spring}
            >
              <PositionsSection
                loadStage={stage >= 5 ? 1 : 0}
                onSelectionChange={setSelectedCount}
                clearSelectionRef={clearSelectionRef}
              />
            </motion.div>

          </div>
        </div>
      </main>

      {/* Floating action bar — appears only when rows are selected */}
      <AnimatePresence>
        {selectedCount > 0 && (
          <motion.div
            key="fab"
            initial={{ opacity: 0, y: FAB.offsetY, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: FAB.offsetY, filter: "blur(8px)" }}
            transition={FAB.transition}
          >
            <FloatingActionBar
              selectedCount={selectedCount}
              onClose={() => clearSelectionRef.current?.()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
