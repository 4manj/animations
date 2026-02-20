"use client";
import { useState, useRef, useCallback, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import svgPaths from "@/lib/svg-paths";
import { AnimatedNumber } from "./AnimatedNumber";

const timeRanges = ["7D", "1M", "3M"] as const;
type TimeRange = typeof timeRanges[number];

/* Chart data per time range — each has 20 points */
const CHART_DATASETS: Record<TimeRange, { price: number; date: string }[]> = {
  "7D": [
    { price: 14200, date: "11 Feb 2026" },
    { price: 14150, date: "11 Feb 2026" },
    { price: 14320, date: "12 Feb 2026" },
    { price: 14280, date: "12 Feb 2026" },
    { price: 14400, date: "13 Feb 2026" },
    { price: 14350, date: "13 Feb 2026" },
    { price: 14500, date: "14 Feb 2026" },
    { price: 14420, date: "14 Feb 2026" },
    { price: 14380, date: "15 Feb 2026" },
    { price: 14550, date: "15 Feb 2026" },
    { price: 14480, date: "16 Feb 2026" },
    { price: 14520, date: "16 Feb 2026" },
    { price: 14600, date: "16 Feb 2026" },
    { price: 14450, date: "17 Feb 2026" },
    { price: 14580, date: "17 Feb 2026" },
    { price: 14500, date: "17 Feb 2026" },
    { price: 14620, date: "18 Feb 2026" },
    { price: 14550, date: "18 Feb 2026" },
    { price: 14480, date: "18 Feb 2026" },
    { price: 14480, date: "18 Feb 2026" },
  ],
  "1M": [
    { price: 13200, date: "27 Dec 2025" },
    { price: 13450, date: "29 Dec 2025" },
    { price: 13100, date: "31 Dec 2025" },
    { price: 13600, date: "02 Jan 2026" },
    { price: 13800, date: "04 Jan 2026" },
    { price: 14100, date: "07 Jan 2026" },
    { price: 13900, date: "09 Jan 2026" },
    { price: 14250, date: "11 Jan 2026" },
    { price: 14000, date: "13 Jan 2026" },
    { price: 14400, date: "15 Jan 2026" },
    { price: 14100, date: "17 Jan 2026" },
    { price: 14550, date: "19 Jan 2026" },
    { price: 14700, date: "21 Jan 2026" },
    { price: 14500, date: "22 Jan 2026" },
    { price: 15023, date: "23 Jan 2026" },
    { price: 14900, date: "25 Jan 2026" },
    { price: 14850, date: "27 Jan 2026" },
    { price: 14750, date: "28 Jan 2026" },
    { price: 14350, date: "30 Jan 2026" },
    { price: 14480, date: "31 Jan 2026" },
  ],
  "3M": [
    { price: 11800, date: "18 Nov 2025" },
    { price: 12100, date: "23 Nov 2025" },
    { price: 11600, date: "28 Nov 2025" },
    { price: 12400, date: "05 Dec 2025" },
    { price: 12800, date: "10 Dec 2025" },
    { price: 12200, date: "15 Dec 2025" },
    { price: 12900, date: "20 Dec 2025" },
    { price: 13200, date: "25 Dec 2025" },
    { price: 12700, date: "30 Dec 2025" },
    { price: 13500, date: "05 Jan 2026" },
    { price: 13100, date: "10 Jan 2026" },
    { price: 13800, date: "15 Jan 2026" },
    { price: 14200, date: "20 Jan 2026" },
    { price: 13900, date: "25 Jan 2026" },
    { price: 14500, date: "30 Jan 2026" },
    { price: 14100, date: "04 Feb 2026" },
    { price: 14700, date: "08 Feb 2026" },
    { price: 14400, date: "13 Feb 2026" },
    { price: 14600, date: "16 Feb 2026" },
    { price: 14480, date: "18 Feb 2026" },
  ],
};

const VIEWBOX_W = 553;
const VIEWBOX_H = 86.86;
const PADDING_TOP = 8;
const PADDING_BOTTOM = 8;

/* Generate SVG polyline points from data */
function dataToPoints(data: { price: number }[]): string {
  const prices = data.map((d) => d.price);
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const range = max - min || 1;

  return data
    .map((d, i) => {
      const x = (i / (data.length - 1)) * VIEWBOX_W;
      const y = PADDING_TOP + ((max - d.price) / range) * (VIEWBOX_H - PADDING_TOP - PADDING_BOTTOM);
      return `${x},${y}`;
    })
    .join(" ");
}

/* Generate SVG fill path (closed polygon) */
function dataToFillPath(data: { price: number }[]): string {
  const prices = data.map((d) => d.price);
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const range = max - min || 1;

  const points = data.map((d, i) => {
    const x = (i / (data.length - 1)) * VIEWBOX_W;
    const y = PADDING_TOP + ((max - d.price) / range) * (VIEWBOX_H - PADDING_TOP - PADDING_BOTTOM);
    return { x, y };
  });

  let path = `M${points[0].x},${points[0].y}`;
  for (let i = 1; i < points.length; i++) {
    path += ` L${points[i].x},${points[i].y}`;
  }
  path += ` L${VIEWBOX_W},${VIEWBOX_H} L0,${VIEWBOX_H} Z`;
  return path;
}

/* Interpolate price and Y position from data */
function interpolateFromData(data: { price: number; date: string }[], xPct: number) {
  const clamped = Math.max(0, Math.min(1, xPct));
  const exactIdx = clamped * (data.length - 1);
  const i = Math.floor(exactIdx);
  const j = Math.min(i + 1, data.length - 1);
  const t = exactIdx - i;
  const price = Math.round(data[i].price + t * (data[j].price - data[i].price));
  return { price, date: data[j].date };
}

function getYFromData(data: { price: number }[], xPct: number): number {
  const prices = data.map((d) => d.price);
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const range = max - min || 1;

  const clamped = Math.max(0, Math.min(1, xPct));
  const exactIdx = clamped * (data.length - 1);
  const i = Math.floor(exactIdx);
  const j = Math.min(i + 1, data.length - 1);
  const t = exactIdx - i;
  const price = data[i].price + t * (data[j].price - data[i].price);
  const svgY = PADDING_TOP + ((max - price) / range) * (VIEWBOX_H - PADDING_TOP - PADDING_BOTTOM);
  return ((VIEWBOX_H - svgY) / VIEWBOX_H) * 100;
}

export function BalanceChart() {
  const [activeRange, setActiveRange] = useState<TimeRange>("1M");
  const [hover, setHover] = useState<{ x: number; pct: number } | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const dragStart = useRef<{ x: number; offset: number } | null>(null);
  const chartRef = useRef<HTMLDivElement>(null);

  const data = CHART_DATASETS[activeRange];
  const polylinePoints = useMemo(() => dataToPoints(data), [data]);
  const fillPath = useMemo(() => dataToFillPath(data), [data]);

  // Live price simulation
  const [livePrice, setLivePrice] = useState(14480.24);
  useEffect(() => {
    const tick = () => {
      setLivePrice((prev) => {
        const delta = (Math.random() - 0.45) * 160;
        return Math.round((prev + delta) * 100) / 100;
      });
      timer = setTimeout(tick, 2000 + Math.random() * 2000);
    };
    let timer = setTimeout(tick, 3000);
    return () => clearTimeout(timer);
  }, []);

  const hoverData = hover ? interpolateFromData(data, hover.pct) : null;
  const dotYPct = hover ? getYFromData(data, hover.pct) : 0;
  const displayValue = hover && hoverData ? hoverData.price : livePrice;

  const basePrice = data[0].price;
  const pctChange = ((displayValue - basePrice) / basePrice) * 100;
  const isPositive = pctChange >= 0;

  // Clear hover on range change
  useEffect(() => {
    setHover(null);
  }, [activeRange]);

  // Throttle mousemove to ~30fps
  const lastMoveTime = useRef(0);
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const now = performance.now();
    if (now - lastMoveTime.current < 33) return;
    lastMoveTime.current = now;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const pct = x / rect.width;
    setHover({ x, pct: Math.max(0, Math.min(1, pct)) });

    if (isDragging && dragStart.current) {
      const dx = e.clientX - dragStart.current.x;
      setDragOffset(dragStart.current.offset + dx);
    }
  }, [isDragging]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    setIsDragging(true);
    dragStart.current = { x: e.clientX, offset: dragOffset };
  }, [dragOffset]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
    dragStart.current = null;
  }, []);

  const handleMouseLeave = useCallback(() => {
    setHover(null);
    setIsDragging(false);
    dragStart.current = null;
  }, []);

  useEffect(() => {
    if (isDragging) {
      const up = () => { setIsDragging(false); dragStart.current = null; };
      window.addEventListener("mouseup", up);
      return () => window.removeEventListener("mouseup", up);
    }
  }, [isDragging]);

  return (
    <div className="bg-background-elevated h-full relative shrink-0 flex-1 min-w-[400px]">
      <div className="flex flex-col items-start justify-between overflow-clip pt-6 rounded-[inherit] size-full">
        {/* Balance + time range */}
        <div className="w-full px-6">
          <div className="flex gap-2 items-start w-full">
            <div className="flex-1 flex flex-col items-start">
              <span className="font-['Inter',sans-serif] text-text-tertiary text-[var(--text-xs)] uppercase tracking-[0.5px]" style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}>
                {hover ? hoverData?.date : "Total Value"}
              </span>
              <div className="flex gap-3 items-baseline w-full">
                <AnimatedNumber
                  value={displayValue}
                  prefix="$"
                  decimals={2}
                  className="font-['Inter',sans-serif] text-foreground text-[32px] tracking-[-0.8px] font-medium"
                  style={{ fontFeatureSettings: "'calt' 0, 'liga' 0" }}
                />
                {/* Badge — dynamic % change */}
                <div className={`${isPositive ? "bg-success/10" : "bg-destructive/10"} flex gap-0.5 items-center justify-center overflow-clip pl-1 pr-2 py-0.5 rounded-full`}>
                  <div className="shrink-0 size-4" style={{ transform: isPositive ? "none" : "rotate(180deg)" }}>
                    <svg className="block size-full" fill="none" viewBox="0 0 16 16">
                      <path d={svgPaths.p31feda90} fill={isPositive ? "var(--success)" : "var(--destructive)"} />
                    </svg>
                  </div>
                  <AnimatedNumber
                    value={Math.abs(Math.round(pctChange * 100) / 100)}
                    suffix="%"
                    decimals={2}
                    className={`font-['Inter',sans-serif] ${isPositive ? "text-success" : "text-destructive"} text-[var(--text-xs)]`}
                    style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}
                  />
                </div>
              </div>
            </div>
            {/* Time range buttons */}
            <div className="bg-background-elevated relative rounded-md shrink-0">
              <div className="flex items-start overflow-clip rounded-[inherit]">
                {timeRanges.map((range) => (
                  <button
                    key={range}
                    onClick={() => setActiveRange(range)}
                    className={`relative shrink-0 px-3.5 py-1.5 text-[var(--text-sm)] font-['Inter',sans-serif] tracking-[-0.2px] transition-colors ${
                      activeRange === range ? "text-foreground" : "text-text-secondary hover:text-foreground"
                    }`}
                    style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}
                  >
                    {range}
                    <div className="absolute border border-border inset-[-0.5px] pointer-events-none" />
                  </button>
                ))}
              </div>
              <div className="absolute border border-border inset-0 pointer-events-none rounded-md" />
            </div>
          </div>
        </div>

        {/* Chart area — interactive */}
        <div
          ref={chartRef}
          className="relative h-24 w-full mt-auto select-none"
          style={{ cursor: isDragging ? "grabbing" : "crosshair" }}
          onMouseMove={handleMouseMove}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
        >
          {/* Grid lines */}
          <div className="absolute inset-0 flex items-start justify-between px-3 pointer-events-none">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="flex flex-col gap-2 h-full items-center">
                <div className="flex-1 w-0">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 100">
                    <line stroke="var(--border)" strokeDasharray="2 2" x1="0.5" x2="0.5" y2="100" />
                  </svg>
                </div>
              </div>
            ))}
          </div>

          {/* SVG Chart — animated polyline */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            fill="none"
            preserveAspectRatio="none"
            viewBox={`0 0 ${VIEWBOX_W} ${VIEWBOX_H}`}
            style={{ transform: `translateX(${dragOffset}px)` }}
          >
            <defs>
              <linearGradient id="chart_fill" x1="276.5" x2="276.5" y1="0" y2={VIEWBOX_H} gradientUnits="userSpaceOnUse">
                <stop stopColor="var(--success)" stopOpacity="0.15" />
                <stop offset="1" stopColor="var(--success)" stopOpacity="0" />
              </linearGradient>
              {hover && (
                <>
                  <clipPath id="clip-left">
                    <rect x="0" y="0" width={hover.pct * VIEWBOX_W} height={VIEWBOX_H} />
                  </clipPath>
                  <clipPath id="clip-right">
                    <rect x={hover.pct * VIEWBOX_W} y="0" width={VIEWBOX_W - hover.pct * VIEWBOX_W} height={VIEWBOX_H} />
                  </clipPath>
                  <linearGradient id="hover_highlight" x1="0" x2={hover.pct * VIEWBOX_W} y1="0" y2="0" gradientUnits="userSpaceOnUse">
                    <stop offset="0" stopColor="var(--success)" stopOpacity="0" />
                    <stop offset="1" stopColor="var(--success)" stopOpacity="0.06" />
                  </linearGradient>
                </>
              )}
            </defs>

            {!hover ? (
              <>
                <motion.path
                  d={fillPath}
                  fill="url(#chart_fill)"
                  initial={false}
                  animate={{ d: fillPath }}
                  transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
                />
                <motion.polyline
                  points={polylinePoints}
                  stroke="var(--success)"
                  strokeWidth="2"
                  fill="none"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  initial={false}
                  animate={{ points: polylinePoints }}
                  transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
                />
              </>
            ) : (
              <>
                <rect x="0" y="0" width={hover.pct * VIEWBOX_W} height={VIEWBOX_H} fill="url(#hover_highlight)" />
                <g clipPath="url(#clip-left)">
                  <motion.path d={fillPath} fill="url(#chart_fill)" initial={false} animate={{ d: fillPath }} transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }} />
                  <motion.polyline points={polylinePoints} stroke="var(--success)" strokeWidth="2" fill="none" strokeLinejoin="round" strokeLinecap="round" initial={false} animate={{ points: polylinePoints }} transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }} />
                </g>
                <g clipPath="url(#clip-right)" opacity="0.25">
                  <motion.path d={fillPath} fill="url(#chart_fill)" initial={false} animate={{ d: fillPath }} transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }} />
                  <motion.polyline points={polylinePoints} stroke="var(--success)" strokeWidth="2" fill="none" strokeLinejoin="round" strokeLinecap="round" initial={false} animate={{ points: polylinePoints }} transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }} />
                </g>
              </>
            )}
          </svg>

          {/* Hover crosshair + dot + tooltip */}
          <AnimatePresence>
            {hover && hoverData && (
              <motion.div
                className="absolute top-0 bottom-0 pointer-events-none"
                style={{ left: hover.x }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.12 }}
              >
                {/* Vertical crosshair — gradient line */}
                <div className="absolute top-0 bottom-0 -translate-x-1/2" style={{ width: 1 }}>
                  <div className="w-full h-full" style={{ background: "linear-gradient(to bottom, transparent 0%, var(--text-tertiary) 20%, var(--text-tertiary) 80%, transparent 100%)", opacity: 0.25 }} />
                </div>

                {/* Dot — follows chart line */}
                <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ bottom: `${dotYPct}%`, left: 0 }}>
                  <div className="absolute inset-[-4px] rounded-full bg-success/10" />
                  <div className="size-3 rounded-full bg-success border-2 border-background-elevated" style={{ boxShadow: "0 0 8px rgba(52, 199, 89, 0.4)" }} />
                </div>

                {/* Tooltip */}
                <div className="absolute -translate-x-1/2" style={{ bottom: `calc(${dotYPct}% + 16px)`, left: 0 }}>
                  <div className="bg-background-elevated/95 backdrop-blur-sm border border-border/60 rounded-lg px-2.5 py-1.5 shadow-lg whitespace-nowrap">
                    <span className="font-['Inter',sans-serif] text-text-tertiary text-[var(--text-2xs)] block" style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}>
                      {hoverData.date}
                    </span>
                    <span className="font-['Inter',sans-serif] text-foreground text-[var(--text-sm)] tracking-[-0.2px] font-medium" style={{ fontFeatureSettings: "'calt' 0, 'liga' 0" }}>
                      ${hoverData.price.toLocaleString()}
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <div className="absolute border border-border inset-[-1px] pointer-events-none shadow-elevation-sm" />
    </div>
  );
}
