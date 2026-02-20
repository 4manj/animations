"use client";
import { useEffect, useState, useMemo, useCallback } from "react";

interface AnimatedNumberProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
  style?: React.CSSProperties;
  /** Delay before mount roll starts (ms). Use to stagger multiple instances. */
  delay?: number;
}

/*
 * Slot-machine rolling digit animation.
 *
 * Each digit is a vertical strip of 0–9 inside overflow:hidden.
 * translateY scrolls to the target digit.
 *
 * Mount: invisible until value arrives, then staggered roll 0 → target
 * Update: smooth 150ms transition, no stagger
 */

const MOUNT_DURATION = 600;
const MOUNT_STAGGER_BUDGET = 200;
const MOUNT_EASING = "cubic-bezier(0.16, 1, 0.3, 1)";

const UPDATE_DURATION = 150;
const UPDATE_EASING = "cubic-bezier(0.33, 1, 0.68, 1)";

const DIGIT_STRIP = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

export function AnimatedNumber({
  value,
  prefix = "",
  suffix = "",
  decimals = 2,
  className = "",
  style,
  delay = 0,
}: AnimatedNumberProps) {
  const formatted = useMemo(() => {
    return value.toLocaleString("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
  }, [value, decimals]);

  // Parse into chars with stable positions
  const chars = useMemo(() => {
    const result: { char: string; isDigit: boolean; digitValue: number }[] = [];
    for (const c of formatted) {
      const d = parseInt(c, 10);
      result.push({ char: c, isDigit: !isNaN(d), digitValue: isNaN(d) ? -1 : d });
    }
    return result;
  }, [formatted]);

  const digitCount = chars.filter((c) => c.isDigit).length;
  const perDigitStagger = digitCount > 1 ? MOUNT_STAGGER_BUDGET / (digitCount - 1) : 0;

  // Phase: "idle" → "rolling" (mount anim) → "live" (update anim)
  const [phase, setPhase] = useState<"idle" | "rolling" | "live">("idle");

  // Trigger mount roll after delay — survives React strict mode
  useEffect(() => {
    const wait = Math.max(50, delay);
    const timer = setTimeout(() => {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setPhase("rolling"));
      });
    }, wait);
    return () => clearTimeout(timer);
  }, [delay]);

  // After mount animation completes, switch to live/update mode
  useEffect(() => {
    if (phase === "rolling") {
      const timer = setTimeout(() => setPhase("live"), MOUNT_DURATION + MOUNT_STAGGER_BUDGET + 50);
      return () => clearTimeout(timer);
    }
  }, [phase]);

  let digitIdx = 0;

  return (
    <span
      className={className}
      style={{
        ...style,
        display: "inline-flex",
        alignItems: "baseline",
        fontVariantNumeric: "tabular-nums",
        opacity: 1,
      }}
    >
      {prefix && <span>{prefix}</span>}
      {chars.map((c, i) => {
        if (!c.isDigit) {
          return <span key={`s-${i}`}>{c.char}</span>;
        }
        const idx = digitIdx;
        digitIdx++;
        return (
          <RollingDigit
            key={`d-${i}`}
            target={phase !== "idle" ? c.digitValue : 0}
            isMount={phase === "rolling"}
            mountDelay={idx * perDigitStagger}
          />
        );
      })}
      {suffix && <span>{suffix}</span>}
    </span>
  );
}

function RollingDigit({
  target,
  isMount,
  mountDelay,
}: {
  target: number;
  isMount: boolean;
  mountDelay: number;
}) {
  const [cellH, setCellH] = useState(0);

  const measureRef = useCallback((el: HTMLSpanElement | null) => {
    if (el) {
      // Round up to avoid sub-pixel bleeding between digits
      const h = Math.ceil(el.getBoundingClientRect().height);
      if (h > 0) setCellH(h);
    }
  }, []);

  // Use percentage-based transform for pixel-perfect alignment
  // Each digit is 10% of the strip (10 digits), so target 3 = -30%
  const translateY = cellH > 0 ? `${-target * 10}%` : "0%";

  return (
    <span
      style={{
        display: "inline-block",
        overflow: "hidden",
        height: cellH > 0 ? cellH : undefined,
        verticalAlign: "bottom",
      }}
    >
      <span
        style={{
          display: "flex",
          flexDirection: "column",
          transform: `translateY(${translateY})`,
          transition: cellH > 0
            ? isMount
              ? `transform ${MOUNT_DURATION}ms ${MOUNT_EASING} ${mountDelay}ms`
              : `transform ${UPDATE_DURATION}ms ${UPDATE_EASING}`
            : "none",
          willChange: "transform",
        }}
      >
        {DIGIT_STRIP.map((d) => (
          <span
            key={d}
            ref={d === 0 ? measureRef : undefined}
            style={{
              height: cellH > 0 ? cellH : undefined,
              lineHeight: cellH > 0 ? `${cellH}px` : 1,
              display: "block",
            }}
          >
            {d}
          </span>
        ))}
      </span>
    </span>
  );
}
