"use client";
import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import svgPaths from "@/lib/svg-paths";

const fontFeature = { fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" } as const;

/* ─────────────────────────────────────────────────────────
 * ANIMATION STORYBOARD — Deposit popup
 *
 *    0ms   backdrop fades in (blur + dim)
 *    0ms   panel scales 0.95 → 1.0, fades in
 *   80ms   title + close button appear
 *  120ms   option cards stagger in (4 cards, 60ms apart)
 *  360ms   all cards visible, idle
 *
 * Exit:
 *    0ms   panel scales down + fades out
 *    0ms   backdrop fades out
 * ───────────────────────────────────────────────────────── */

const BACKDROP = {
  fadeIn:  0.25,
  fadeOut: 0.2,
};

const PANEL = {
  spring: { type: "spring" as const, visualDuration: 0.35, bounce: 0.18 },
  scale:  0.95,
};

const CARDS = {
  stagger:  0.06,
  offsetY:  12,
  spring: { type: "spring" as const, visualDuration: 0.3, bounce: 0.15 },
  initialDelay: 0.08,
};

/* ── Icon components ── */
function TransferIcon() {
  return (
    <svg className="block size-full" fill="none" viewBox="0 0 20 20">
      <path d={svgPaths.pa387600} fill="var(--accent-pink)" />
    </svg>
  );
}

function WalletIcon() {
  return (
    <svg className="block size-full" fill="none" viewBox="0 0 20 20">
      <path d={svgPaths.p3650e380} fill="var(--text-secondary)" />
    </svg>
  );
}

function MoonpayIcon() {
  return (
    <svg className="block size-full" fill="none" viewBox="0 0 20 20">
      <path d={svgPaths.p2ab17280} fill="var(--text-secondary)" />
    </svg>
  );
}

function QrIcon() {
  return (
    <svg className="block size-full" fill="none" viewBox="0 0 20 20">
      <path d={svgPaths.p34d4100} fill="var(--text-secondary)" />
    </svg>
  );
}

/* ── Deposit options data ── */
const DEPOSIT_OPTIONS = [
  {
    icon: TransferIcon,
    title: "Transfer within Accounts",
    description: "Move funds between linked accounts",
    accent: true,
  },
  {
    icon: WalletIcon,
    title: "Transfer from external wallets",
    description: "Send crypto from another wallet.",
    accent: false,
  },
  {
    icon: MoonpayIcon,
    title: "Buy crypto via MoonPay",
    description: "Buy crypto with card or bank.",
    accent: false,
  },
  {
    icon: QrIcon,
    title: "Receive Funds",
    description: "Get your address or QR.",
    accent: false,
  },
];

/* ── Option card ── */
function OptionCard({
  icon: Icon,
  title,
  description,
  accent,
  index,
}: {
  icon: React.FC;
  title: string;
  description: string;
  accent: boolean;
  index: number;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, y: CARDS.offsetY }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        ...CARDS.spring,
        delay: CARDS.initialDelay + index * CARDS.stagger,
      }}
      className="relative flex items-center gap-4 w-full px-4 py-4 rounded-xl cursor-pointer
                 hover:bg-[rgba(255,255,255,0.04)] transition-colors group"
    >
      {/* Icon container */}
      <div
        className="flex items-center justify-center rounded-full size-11 shrink-0"
        style={{
          backgroundColor: accent ? "rgba(251,75,163,0.14)" : "rgba(255,255,255,0.06)",
        }}
      >
        <div className="size-5">
          <Icon />
        </div>
      </div>

      {/* Text */}
      <div className="flex flex-col items-start flex-1 min-w-0 gap-0.5">
        <span
          className="font-['Inter',sans-serif] text-foreground text-[15px] tracking-[-0.2px] leading-5 font-medium"
          style={fontFeature}
        >
          {title}
        </span>
        <span
          className="font-['Inter',sans-serif] text-text-tertiary text-[13px] leading-4"
          style={fontFeature}
        >
          {description}
        </span>
      </div>

      {/* Chevron */}
      <div className="size-5 shrink-0 text-text-tertiary group-hover:text-text-secondary transition-colors">
        <svg className="block size-full" fill="none" viewBox="0 0 20 20">
          <path d={svgPaths.p2a044f00} fill="currentColor" />
        </svg>
      </div>

      {/* Card border */}
      <div aria-hidden className="absolute inset-0 border border-border rounded-xl pointer-events-none" />
    </motion.button>
  );
}

/* ── Main popup ── */
interface DepositPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DepositPopup({ isOpen, onClose }: DepositPopupProps) {
  /* Close on Escape */
  useEffect(() => {
    if (!isOpen) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: BACKDROP.fadeIn }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            initial={{ opacity: 0, scale: PANEL.scale }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: PANEL.scale }}
            transition={PANEL.spring}
            className="relative w-[420px] rounded-2xl z-10"
            style={{
              background: "linear-gradient(180deg, var(--background-elevated) 0%, var(--background-subtle) 100%)",
            }}
          >
            <div className="flex flex-col p-6 gap-5">
              {/* Header — centered title, absolute close button */}
              <div className="relative flex items-center justify-center">
                <span
                  className="font-['Inter',sans-serif] text-foreground text-[17px] tracking-[-0.3px] font-medium"
                  style={fontFeature}
                >
                  Deposit Funds
                </span>
                <button
                  onClick={onClose}
                  className="absolute right-0 flex items-center justify-center size-8 rounded-lg cursor-pointer
                             hover:bg-[rgba(255,255,255,0.06)] transition-colors"
                >
                  <svg className="size-5" fill="none" viewBox="0 0 20 20">
                    <path d={svgPaths.p1167ea80} fill="var(--text-tertiary)" />
                  </svg>
                </button>
              </div>

              {/* Option cards */}
              <div className="flex flex-col gap-3">
                {DEPOSIT_OPTIONS.map((option, i) => (
                  <OptionCard
                    key={option.title}
                    icon={option.icon}
                    title={option.title}
                    description={option.description}
                    accent={option.accent}
                    index={i}
                  />
                ))}
              </div>
            </div>

            {/* Panel border overlay */}
            <div
              aria-hidden
              className="absolute border border-border inset-0 pointer-events-none rounded-2xl shadow-[0px_4px_24px_-4px_rgba(0,0,0,0.3)]"
            />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
