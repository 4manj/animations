"use client";
import { useState, useEffect } from "react";
import { AnimatedNumber } from "./AnimatedNumber";

const BASE_TOTAL = 14480.22;
const ALLOC_META = [
  { label: "Holdings", color: "var(--accent-pink)", ratio: 0.20 },
  { label: "DeFi Positions", color: "var(--accent-pink-light)", ratio: 0.45 },
  { label: "Pending Orders", color: "var(--accent-pink-mid)", ratio: 0.35 },
];

function randomAllocations(total: number) {
  // Slightly jitter the ratios so they feel organic
  const r0 = 0.20 + (Math.random() - 0.5) * 0.02;
  const r1 = 0.45 + (Math.random() - 0.5) * 0.02;
  const r2 = 1 - r0 - r1;
  return [
    Math.round(total * r0 * 100) / 100,
    Math.round(total * r1 * 100) / 100,
    Math.round(total * r2 * 100) / 100,
  ];
}

export function AllocationWidget() {
  const [, setTotal] = useState(BASE_TOTAL);
  const [values, setValues] = useState(() => [
    Math.round(BASE_TOTAL * 0.20 * 100) / 100,
    Math.round(BASE_TOTAL * 0.45 * 100) / 100,
    Math.round(BASE_TOTAL * 0.35 * 100) / 100,
  ]);

  // Live fluctuation every 2-4s
  useEffect(() => {
    const tick = () => {
      setTotal((prev) => {
        const delta = (Math.random() - 0.45) * 120;
        const next = Math.round((prev + delta) * 100) / 100;
        setValues(randomAllocations(next));
        return next;
      });
      timer = setTimeout(tick, 2000 + Math.random() * 2000);
    };
    let timer = setTimeout(tick, 3500);
    return () => clearTimeout(timer);
  }, []);
  return (
    <div className="bg-background-elevated h-full relative shrink-0 w-[475px]">
      <div className="flex flex-col items-start justify-between overflow-clip p-6 rounded-[inherit] size-full">
        {/* Content area */}
        <div className="flex items-center justify-between w-full">
          {/* Legend */}
          <div className="flex flex-col gap-2.5 items-start justify-center w-[229px]">
            {ALLOC_META.map((item, i) => (
              <div key={item.label} className="flex items-center w-full">
                {/* Dot */}
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="shrink-0">
                  <circle cx="9" cy="9" r="5.5" fill={item.color} />
                  <circle cx="9" cy="9" r="4.5" stroke="var(--background-elevated)" strokeWidth="1.8" />
                </svg>
                <span className="flex-1 font-['Inter',sans-serif] text-text-secondary text-[var(--text-sm)] tracking-[-0.2px]" style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}>
                  {item.label}
                </span>
                <AnimatedNumber
                  value={values[i]}
                  prefix="$"
                  decimals={2}
                  delay={300 + i * 120}
                  className="font-['Inter',sans-serif] text-foreground text-[var(--text-sm)] tracking-[-0.2px]"
                  style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}
                />
              </div>
            ))}
          </div>
          {/* Animated donut chart */}
          <div className="shrink-0 size-[90px]">
            <AnimatedDonut ratios={values.map((v) => v / values.reduce((a, b) => a + b, 0))} />
          </div>
        </div>

        {/* Agents section */}
        <div className="flex items-center justify-between w-full">
          <div className="flex gap-2 h-6 items-center">
            {/* Token group */}
            <div className="flex items-start pr-1">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-accent-pink/24 mr-[-4px] relative rounded-full shrink-0 size-6">
                  <div className="absolute border-2 border-background-elevated inset-[-2px] pointer-events-none rounded-full" />
                </div>
              ))}
              <div className="bg-secondary flex flex-col items-center justify-center mr-[-4px] py-1 relative rounded-full shrink-0 w-6">
                <div className="absolute border-2 border-background-elevated inset-[-2px] pointer-events-none rounded-full" />
                <span className="font-['Inter',sans-serif] text-text-secondary text-[var(--text-xs)] text-center w-full" style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}>
                  +3
                </span>
              </div>
            </div>
            <span className="font-['Inter',sans-serif] text-text-secondary text-[var(--text-xs)] text-center" style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}>
              7 Agents
            </span>
          </div>
          {/* See All button */}
          <button className="bg-background-elevated relative rounded-md shrink-0 cursor-pointer hover:bg-background-subtle transition-colors px-3 py-1.5">
            <span className="font-['Inter',sans-serif] text-text-secondary text-[var(--text-sm)] tracking-[-0.2px]" style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}>
              See All
            </span>
            <div className="absolute border border-border inset-0 pointer-events-none rounded-md shadow-elevation-sm" />
          </button>
        </div>
      </div>
      <div className="absolute border border-border inset-[-1px] pointer-events-none shadow-elevation-sm" />
    </div>
  );
}

const DONUT_RADIUS = 35;
const DONUT_STROKE = 14;
const DONUT_CIRCUMFERENCE = 2 * Math.PI * DONUT_RADIUS;
const DONUT_COLORS = [
  "var(--accent-pink)",       // Holdings — hot pink
  "var(--accent-pink-light)", // DeFi Positions — light pink
  "var(--accent-pink-mid)",   // Pending Orders — mid pink
];
const GAP_DEG = 4;
const GAP_LEN = (GAP_DEG / 360) * DONUT_CIRCUMFERENCE;

/*
 * Animated donut: one continuous trim-path sweep reveals all segments.
 *
 * Technique: colored segments are laid out at their final positions (static).
 * A single white mask circle animates stroke-dasharray from 0 → full circumference,
 * acting as a reveal wipe. The mask has a spring-bounce curve so the stroke
 * overshoots and settles, giving it life.
 *
 * On live value updates, segments smoothly resize via CSS transition.
 */
function AnimatedDonut({ ratios }: { ratios: number[] }) {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setRevealed(true), 500);
    return () => clearTimeout(timer);
  }, []);

  // Compute static segment positions
  const totalGapLen = GAP_LEN * ratios.length;
  const usableLen = DONUT_CIRCUMFERENCE - totalGapLen;

  const segments: { len: number; offset: number; color: string }[] = [];
  let acc = 0;
  for (let i = 0; i < ratios.length; i++) {
    const segLen = ratios[i] * usableLen;
    const segStart = acc + i * GAP_LEN;
    segments.push({ len: segLen, offset: segStart, color: DONUT_COLORS[i] });
    acc += segLen;
  }

  const maskDash = revealed
    ? `${DONUT_CIRCUMFERENCE} 0`
    : `0 ${DONUT_CIRCUMFERENCE}`;

  return (
    <svg className="block size-full" viewBox="0 0 94 94" fill="none"
      style={{ transform: "rotate(-90deg)" }}>
      <defs>
        <mask id="donut-reveal">
          {/* Single sweep stroke — the trim path */}
          <circle
            cx="47"
            cy="47"
            r={DONUT_RADIUS}
            fill="none"
            stroke="white"
            strokeWidth={DONUT_STROKE + 4}
            strokeDasharray={maskDash}
            strokeLinecap="butt"
            style={{
              transition: revealed
                ? `stroke-dasharray 1.3s cubic-bezier(0.34, 1.3, 0.64, 1)`
                : "none",
            }}
          />
        </mask>
      </defs>

      {/* Colored segments — static positions, revealed by the mask sweep */}
      <g mask="url(#donut-reveal)">
        {segments.map((seg, i) => (
          <circle
            key={i}
            cx="47"
            cy="47"
            r={DONUT_RADIUS}
            fill="none"
            stroke={seg.color}
            strokeWidth={DONUT_STROKE}
            strokeDasharray={`${seg.len} ${DONUT_CIRCUMFERENCE - seg.len}`}
            strokeDashoffset={-seg.offset}
            strokeLinecap="butt"
            style={{
              transition: "stroke-dasharray 0.6s cubic-bezier(0.33, 1, 0.68, 1), stroke-dashoffset 0.6s cubic-bezier(0.33, 1, 0.68, 1)",
            }}
          />
        ))}
      </g>
    </svg>
  );
}