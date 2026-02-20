"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import svgPaths from "@/lib/svg-paths";
import { AnimatedNumber } from "./AnimatedNumber";
import { DepositPopup } from "./DepositPopup";

const fontFeature = { fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" } as const;

/* ── Chain filter data ── */
const chains = ["All", "Solana", "Polygon", "Hyperliquid"] as const;

/* ── Token data ── */
interface Token {
  symbol: string;
  price: string;
  priceNum: number;
  balance: string;
  balanceNum: number;
  balanceLabel: string;
  image: string;
  chain: "Solana" | "Polygon" | "Hyperliquid";
  chainColor: string;
  chainLabel: string;
}

const tokens: Token[] = [
  { symbol: "USDC", price: "$1", priceNum: 1, balance: "$2,836.92", balanceNum: 2836.92, balanceLabel: "2,836.92 USDC", image: "/assets/f22e669b0b8382e1f39459412da1301deb885e27.png", chain: "Solana", chainColor: "#9945FF", chainLabel: "S" },
  { symbol: "BONK", price: "$0.143", priceNum: 0.143, balance: "$10.12", balanceNum: 10.12, balanceLabel: "7.82 JUP", image: "/assets/eb6a04582d64711aa8ee66249d82fe0ff045ef0a.png", chain: "Solana", chainColor: "#9945FF", chainLabel: "S" },
  { symbol: "USDC.e", price: "$1", priceNum: 1, balance: "$14", balanceNum: 14, balanceLabel: "14 USDC.e", image: "/assets/f22e669b0b8382e1f39459412da1301deb885e27.png", chain: "Polygon", chainColor: "#a325d9", chainLabel: "P" },
  { symbol: "USDC (perps)", price: "$1", priceNum: 1, balance: "$35", balanceNum: 35, balanceLabel: "35 USDC perps", image: "/assets/f22e669b0b8382e1f39459412da1301deb885e27.png", chain: "Hyperliquid", chainColor: "#002722", chainLabel: "H" },
];

/* ─────────────────────────────────────────────────────────
 * ANIMATION STORYBOARD — Filter switch
 *
 *    0ms   filter button clicked
 *    0ms   old list cross-fades out (100ms)
 *    0ms   container height springs to new size
 *  100ms   new list cross-fades in with stagger (y 6→0)
 * ───────────────────────────────────────────────────────── */

/* Dropdown open — stagger entrance */
const OPEN = {
  stagger:  0.06,    // seconds between each section
  offsetY:  8,       // px each section slides up from
  spring: { type: "spring" as const, stiffness: 400, damping: 30 },
};

/* Filter switch — cross-fade + height spring */
const FILTER = {
  crossFade:  0.12,  // seconds for list fade out/in
  stagger:    0.04,  // seconds between each row entering
  offsetY:    6,     // px each row slides up from
  spring: { type: "spring" as const, visualDuration: 0.3, bounce: 0.15 },
  height: { type: "spring" as const, visualDuration: 0.35, bounce: 0.12 },
};

function StaggerItem({ index, children }: { index: number; children: React.ReactNode }) {
  return (
    <motion.div
      className="w-full"
      initial={{ opacity: 0, y: OPEN.offsetY }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...OPEN.spring, delay: index * OPEN.stagger }}
    >
      {children}
    </motion.div>
  );
}

/* ── Chain badge ── */
function ChainBadge({ token }: { token: Token }) {
  return (
    <div
      className="absolute -bottom-0.5 -right-0.5 size-4 rounded-full flex items-center justify-center text-[7px] font-bold text-white shadow-[0px_1.5px_3px_0px_rgba(27,28,29,0.15)]"
      style={{ backgroundColor: token.chainColor }}
    >
      {token.chainLabel}
    </div>
  );
}

/* ── Smooth auto-height container ── */
function AnimatedHeight({ children, spring }: { children: React.ReactNode; spring: Record<string, unknown> }) {
  const innerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | "auto">("auto");

  useEffect(() => {
    const el = innerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const h = entry.borderBoxSize?.[0]?.blockSize ?? entry.contentRect.height;
      setHeight(h);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <motion.div
      animate={{ height }}
      transition={spring}
      style={{ overflow: "hidden" }}
    >
      <div ref={innerRef}>{children}</div>
    </motion.div>
  );
}

/* ── Token row ── */
function TokenRowContent({ token, index, isVisible }: { token: Token; index: number; isVisible: boolean }) {
  return (
    <div className="flex gap-3 items-center w-full">
      <div className="relative rounded-full shrink-0 size-8">
        <div className="absolute inset-0 rounded-full overflow-hidden">
          <img alt={token.symbol} className="absolute left-0 max-w-none size-full top-0" src={token.image} />
        </div>
        <ChainBadge token={token} />
      </div>
      <div className="flex flex-col flex-1 items-start min-w-0">
        <span className="font-['Inter',sans-serif] text-foreground text-[var(--text-sm)] tracking-[-0.2px] leading-5 truncate w-full" style={fontFeature}>
          {token.symbol}
        </span>
        <span className="font-['Inter',sans-serif] text-text-tertiary text-[var(--text-2xs)] leading-3" style={fontFeature}>
          {token.price}
        </span>
      </div>
      <div className="flex flex-col items-end shrink-0 whitespace-nowrap">
        {isVisible ? (
          <AnimatedNumber
            value={token.balanceNum}
            prefix="$"
            decimals={token.balanceNum % 1 === 0 ? 0 : 2}
            delay={200 + index * 100}
            className="font-['Inter',sans-serif] text-foreground text-[var(--text-sm)] tracking-[-0.2px] leading-5"
            style={fontFeature}
          />
        ) : (
          <span className="font-['Inter',sans-serif] text-foreground text-[var(--text-sm)] tracking-[-0.2px] leading-5" style={fontFeature}>
            {token.balance}
          </span>
        )}
        <span className="font-['Inter',sans-serif] text-text-tertiary text-[var(--text-2xs)] leading-3" style={fontFeature}>
          {token.balanceLabel}
        </span>
      </div>
    </div>
  );
}

/* ── Main dropdown ── */
interface WalletDropdownProps {
  isOpen: boolean;
  onClose: () => void;
}

export function WalletDropdown({ isOpen, onClose }: WalletDropdownProps) {
  const [activeChain, setActiveChain] = useState<string>("All");
  const [copied, setCopied] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [depositOpen, setDepositOpen] = useState(false);

  useEffect(() => {
    if (isOpen && !hasOpened) setHasOpened(true);
  }, [isOpen, hasOpened]);

  /* Close on click outside */
  useEffect(() => {
    if (!isOpen) return;
    function handleClick(e: MouseEvent) {
      const dropdown = document.querySelector("[data-wallet-dropdown]");
      if (dropdown && !dropdown.contains(e.target as Node)) {
        onClose();
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [isOpen, onClose]);

  /* Close on Escape */
  useEffect(() => {
    if (!isOpen) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  const filteredTokens =
    activeChain === "All" ? tokens : tokens.filter((t) => t.chain === activeChain);

  function handleCopy() {
    navigator.clipboard.writeText("7xKX...m9Fj").catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <>
    <DepositPopup isOpen={depositOpen} onClose={() => setDepositOpen(false)} />
    <AnimatePresence mode="wait">
      {isOpen && (
        <motion.div
          data-wallet-dropdown
          key="wallet-dropdown"
          initial={{ opacity: 0, y: -8, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.97 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute top-full right-0 mt-2 w-[340px] z-[60] rounded-[var(--radius)]"
          style={{
            background: "linear-gradient(180deg, var(--background-elevated) 34.6%, var(--background-subtle) 100%)",
          }}
        >
          <div className="flex flex-col overflow-clip rounded-[inherit] w-full">
            {/* ── Account row ── */}
            <StaggerItem index={0}>
              <div className="bg-background-elevated relative w-full">
                <div className="flex items-center overflow-clip rounded-[inherit] w-full">
                  <div className="flex gap-3 items-center p-4 w-full">
                    <div className="flex items-center gap-2">
                      <div
                        className="flex items-center justify-center rounded-full size-9 shrink-0"
                        style={{ backgroundColor: "rgba(251,75,163,0.16)" }}
                      >
                        <span className="font-['Inter',sans-serif] text-foreground text-[var(--text-2xs)] tracking-[-0.16px] leading-4" style={fontFeature}>
                          M
                        </span>
                      </div>
                      <div className="flex flex-col items-start">
                        <span className="font-['Inter',sans-serif] text-foreground text-[var(--text-sm)] tracking-[-0.2px] leading-5" style={fontFeature}>
                          Main Account
                        </span>
                        <button onClick={handleCopy} className="flex gap-1 items-center cursor-pointer">
                          <span className="font-['Inter',sans-serif] text-text-secondary text-[var(--text-2xs)] leading-3" style={fontFeature}>
                            {copied ? "copied!" : "copy address"}
                          </span>
                          <svg className="size-4 shrink-0" fill="none" viewBox="0 0 16 16">
                            <path d={svgPaths.p229ebf00} fill="var(--text-tertiary)" />
                          </svg>
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-1 items-center justify-end">
                      <button
                        className="flex items-center justify-center overflow-clip px-2.5 py-1 rounded-[var(--radius)] cursor-pointer"
                        style={{ backgroundColor: "rgba(251,75,163,0.1)" }}
                      >
                        <span className="font-['Inter',sans-serif] text-accent-pink text-[var(--text-sm)] tracking-[-0.2px] leading-5" style={fontFeature}>
                          Switch
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
                <div aria-hidden className="absolute border-b border-border inset-0 pointer-events-none" />
              </div>
            </StaggerItem>

            {/* ── Total holdings + deposit ── */}
            <StaggerItem index={1}>
              <div className="bg-background-elevated relative w-full">
                <div className="flex flex-col justify-center overflow-clip rounded-[inherit] w-full">
                  <div className="flex flex-col gap-4 items-start justify-center p-4 w-full">
                    <div className="flex gap-4 items-end justify-end w-full">
                      <div className="flex flex-col flex-1 gap-1 items-start min-w-0">
                        <span className="font-['Inter',sans-serif] text-text-tertiary text-[var(--text-xs)] leading-4 w-full" style={fontFeature}>
                          Total Holdings
                        </span>
                        {hasOpened ? (
                          <div className="flex items-baseline">
                            <AnimatedNumber
                              value={2896.04}
                              prefix="$"
                              decimals={2}
                              delay={100}
                              className="font-['Inter',sans-serif] text-[var(--text-lg)] tracking-[-0.4px] leading-8 text-foreground"
                              style={{ fontFeatureSettings: "'calt' 0, 'liga' 0" }}
                            />
                          </div>
                        ) : (
                          <span className="font-['Inter',sans-serif] text-[var(--text-lg)] tracking-[-0.4px] leading-8 w-full" style={{ fontFeatureSettings: "'calt' 0, 'liga' 0" }}>
                            <span className="text-foreground">$2,896</span>
                            <span className="text-text-secondary">.04</span>
                          </span>
                        )}
                      </div>

                      <button
                        onClick={() => setDepositOpen(true)}
                        className="bg-background-elevated relative rounded-[var(--radius)] shrink-0 cursor-pointer hover:bg-background-subtle transition-colors"
                      >
                        <div className="flex gap-0.5 items-center justify-center overflow-clip p-1.5 rounded-[inherit]">
                          <svg className="shrink-0 size-5" fill="none" viewBox="0 0 20 20">
                            <path d={svgPaths.p25c70100} fill="var(--accent-pink)" />
                          </svg>
                          <div className="flex items-center justify-center px-1">
                            <span className="font-['Inter',sans-serif] text-text-secondary text-[var(--text-sm)] tracking-[-0.2px] leading-5" style={fontFeature}>
                              Deposit
                            </span>
                          </div>
                        </div>
                        <div aria-hidden className="absolute border border-border inset-0 pointer-events-none rounded-[var(--radius)] shadow-elevation-sm" />
                      </button>
                    </div>
                  </div>
                </div>
                <div aria-hidden className="absolute border-b border-border inset-0 pointer-events-none" />
              </div>
            </StaggerItem>

            {/* ── Token search / filter section ── */}
            <div className="w-full overflow-clip rounded-[inherit]">
              <div className="flex flex-col pb-6 pt-4 px-4 w-full gap-6">
                {/* Chain filter tags */}
                <StaggerItem index={2}>
                  <div className="flex gap-1.5 items-start">
                    {chains.map((chain) => {
                      const isActive = activeChain === chain;
                      return (
                        <button
                          key={chain}
                          onClick={() => setActiveChain(chain)}
                          className={`flex items-center justify-center overflow-clip px-2 py-1 rounded-[var(--radius-button)] cursor-pointer transition-colors ${
                            isActive ? "bg-secondary" : "bg-background-elevated"
                          }`}
                          style={!isActive ? { boxShadow: "inset 0 0 0 1px var(--border)" } : undefined}
                        >
                          <span className="font-['Inter',sans-serif] text-text-secondary text-[var(--text-xs)] leading-4" style={fontFeature}>
                            {chain}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </StaggerItem>

                {/* Token list — height springs, content cross-fades */}
                <AnimatedHeight spring={FILTER.height}>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activeChain}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: FILTER.crossFade }}
                      className="flex flex-col gap-4 w-full"
                    >
                      {filteredTokens.map((token, i) => (
                        <motion.div
                          key={token.symbol}
                          initial={{ opacity: 0, y: FILTER.offsetY }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ ...FILTER.spring, delay: i * FILTER.stagger }}
                        >
                          <TokenRowContent token={token} index={i} isVisible={hasOpened} />
                        </motion.div>
                      ))}
                      {filteredTokens.length === 0 && (
                        <span className="font-['Inter',sans-serif] text-text-tertiary text-[var(--text-xs)] leading-4" style={fontFeature}>
                          No tokens on this chain
                        </span>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </AnimatedHeight>
              </div>
            </div>
          </div>

          {/* Overlays */}
          <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_-1px_1px_-0.5px_rgba(23,23,23,0.04)]" />
          <div aria-hidden className="absolute border border-border inset-0 pointer-events-none rounded-[var(--radius)] shadow-[0px_2px_6px_-3px_rgba(23,23,23,0.02)]" />
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
}
