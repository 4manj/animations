"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import svgPaths from "@/lib/svg-paths";
import { AnimatedNumber } from "./AnimatedNumber";

export type ProtocolType = "dlmm" | "perps" | "lending" | "staking" | "prediction";

export interface RowDetails {
  items: { label: string; value: string; color?: string }[];
  action: string;
  date: string;
  initiatedBy: string;
}

export interface Position {
  pool?: string;
  market?: string;
  token?: string;
  tokenIcon?: string;
  side?: string;
  sideColor?: "success" | "destructive";
  positionA?: { icon: string; value: string };
  positionB?: { icon: string; value: string };
  range?: string;
  rangeBadge?: { label: string; color: "success" | "warning" };
  entryNow?: string;
  liqPrice?: string;
  margin?: string;
  feeApr?: string;
  balance?: string;
  staked?: string;
  priceChange?: string;
  priceChangeColor?: "success" | "destructive";
  yield?: string;
  apy?: string;
  value: string;
  valueChange?: string;
  valueChangeColor?: "success" | "destructive";
  status?: string;
  statusColor?: "success" | "warning" | "destructive";
  details?: RowDetails;
}

export interface ProtocolSection {
  title: string;
  value: string;
  columns: string[];
  rows: Position[];
  details?: RowDetails;
}

export interface ProtocolData {
  name: string;
  icon: string;
  positions: number;
  totalValue: string;
  health?: { value: string; color: "success" | "warning" | "destructive" };
  type: ProtocolType;
  columns: string[];
  rows: Position[];
  details?: RowDetails; // card-level fallback (used if rows don't have their own)
  sections?: ProtocolSection[];
}

const protocolIcons: Record<string, React.ReactNode> = {
  meteora: (
    <div className="bg-background-elevated rounded-full overflow-clip shrink-0 size-6">
      <img alt="" className="size-full object-cover rounded-full" src={"/assets/6111308a6a9f6cebb25cb94c28825b3f0b64320f.png"} />
    </div>
  ),
  raydium: (
    <div className="bg-background-elevated rounded-full overflow-clip shrink-0 size-6">
      <img alt="" className="size-full object-cover rounded-full" src={"/assets/371f203c2d874fb20c6061248a34b605712dec88.png"} />
    </div>
  ),
  drift: (
    <div className="bg-background-elevated rounded-full overflow-clip shrink-0 size-6">
      <img alt="" className="size-full object-cover" src={"/assets/088e0536bb50458e7136e5b8e5c679cec045857b.png"} />
    </div>
  ),
  hyperliquid: (
    <div className="bg-background-elevated rounded-full overflow-clip shrink-0 size-6 flex items-center justify-center">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d={svgPaths.p2ab17280} fill="#70F6DC" />
      </svg>
    </div>
  ),
  kamino: (
    <div className="shrink-0 size-6 rounded-full overflow-clip">
      <img alt="" className="size-full object-cover" src={"/assets/2804800df392d340dee62e13388b108491d94d45.png"} />
    </div>
  ),
  sanctum: (
    <div className="shrink-0 size-6 rounded-full overflow-clip">
      <img alt="" className="size-full object-cover" src={"/assets/ad084cd49d070bbba3826b43461bf6ad98604aac.png"} />
    </div>
  ),
  lulo: (
    <div className="shrink-0 size-6 rounded-full overflow-clip">
      <img alt="" className="size-full object-cover" src={"/assets/dd0701215e613ea15a2d04569e1980c896e95a66.png"} />
    </div>
  ),
  polymarket: (
    <div className="shrink-0 size-6 rounded-full overflow-clip bg-[#2e5cff]">
      <img alt="" className="size-full object-cover" src={"/assets/2da2821c8af27fcf6e0ab3695c260a6cfd246a3c.png"} />
    </div>
  ),
};

const assetIcons: Record<string, React.ReactNode> = {
  "sol-usdc": (
    <div className="relative shrink-0 size-6">
      <img alt="" className="absolute inset-0 size-6 object-cover rounded-full" src={"/assets/beb94b42628ccb0bb1496c15b61d0b8d9c0e68ff.png"} />
      <div className="absolute h-6 left-3 top-0 w-3 overflow-hidden">
        <img alt="" className="absolute h-full left-[-100%] w-[200%] object-cover" src={"/assets/f22e669b0b8382e1f39459412da1301deb885e27.png"} />
      </div>
    </div>
  ),
  "sol-perp": (
    <div className="shrink-0 size-6 bg-[#12181b] rounded-full overflow-clip flex items-center justify-center">
      <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
        <path d={svgPaths.p1f50dac0 || ""} fill="url(#sol_a)" />
      </svg>
    </div>
  ),
  sol: (
    <div className="shrink-0 size-6 rounded-full overflow-clip">
      <img alt="" className="size-full object-cover" src={"/assets/beb94b42628ccb0bb1496c15b61d0b8d9c0e68ff.png"} />
    </div>
  ),
  "btc-perp": (
    <div className="shrink-0 size-6 rounded-full overflow-clip">
      <img alt="" className="size-full object-cover" src={"/assets/020a5de0de7df0e94ee81322ac0fd73114eadc5d.png"} />
    </div>
  ),
  usdc: (
    <div className="shrink-0 size-6 rounded-full overflow-clip">
      <img alt="" className="size-full object-cover" src={"/assets/8cba0cbcfa3448b677be0e966ecd250f178bb1bf.png"} />
    </div>
  ),
  "inf-staking": (
    <div className="shrink-0 size-6 rounded-full overflow-clip">
      <img alt="" className="size-full object-cover" src={"/assets/1f4e093cd7ff5414524d1bd51da7067c3ffe4d7e.png"} />
    </div>
  ),
  msol: (
    <div className="shrink-0 size-6 rounded-full overflow-clip">
      <img alt="" className="size-full object-cover" src={"/assets/69945136f84cb5de1b132a2532e8bca582b2c61d.png"} />
    </div>
  ),
};

const colorMap = {
  success: "text-success",
  warning: "text-warning-subtle",
  destructive: "text-destructive",
};

const bgColorMap = {
  success: "bg-success/10 text-success",
  warning: "bg-[rgba(251,198,75,0.16)] text-warning-subtle",
  destructive: "bg-destructive/16 text-destructive",
};

/* Expand/collapse spring */
const EXPAND_TRANSITION = {
  type: "spring" as const,
  stiffness: 350,
  damping: 32,
};

export function ProtocolCard({
  protocol,
  checked = false,
  onCheckedChange,
  checkedRows,
  onRowCheckedChange,
}: {
  protocol: ProtocolData;
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  checkedRows?: Set<number>;
  onRowCheckedChange?: (rowIdx: number, checked: boolean) => void;
}) {
  const [expanded, setExpanded] = useState(
    protocol.name === "Meteora" || protocol.name === "Drift"
  );
  const [hasExpanded, setHasExpanded] = useState(expanded);

  useEffect(() => {
    if (expanded && !hasExpanded) setHasExpanded(true);
  }, [expanded, hasExpanded]);

  const hasSections = protocol.sections && protocol.sections.length > 0;

  return (
    <div className="relative rounded-[var(--radius-button)] shrink-0 w-full">
      <div className="flex flex-col items-start overflow-clip rounded-[inherit] w-full">
        {/* Protocol header row */}
        <div
          className="bg-background-elevated h-12 relative shrink-0 w-full cursor-pointer"
          onClick={() => setExpanded(!expanded)}
        >
          <div className="absolute border-border border-l border-r border-t inset-[-1px_-1px_0_-1px] pointer-events-none rounded-tl-[7px] rounded-tr-[7px]" />
          <div className="flex items-center justify-end size-full">
            <div className="flex items-center justify-end px-4 py-2 size-full">
              {/* Left: protocol info */}
              <div className="flex flex-1 gap-3 h-full items-center min-w-[250px]">
                <div className="flex gap-1.5 items-center">
                  {protocolIcons[protocol.icon]}
                  <span
                    className="font-['Inter',sans-serif] text-foreground text-[var(--text-sm)] tracking-[-0.2px]"
                    style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}
                  >
                    {protocol.name}
                  </span>
                </div>
                <div className="bg-text-secondary/10 flex gap-0.5 items-center justify-center overflow-clip pl-2 pr-1 py-0.5 rounded-full">
                  <span
                    className="font-['Inter',sans-serif] text-text-tertiary text-[var(--text-xs)]"
                    style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}
                  >
                    {protocol.positions} {protocol.positions === 1 ? "position" : "positions"}
                  </span>
                  <div className="shrink-0 size-4">
                    <svg className="block size-full" fill="none" viewBox="0 0 16 16">
                      <path d={svgPaths.p1b496900} fill="var(--text-tertiary)" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Right: health + value + chevron + checkbox */}
              <div className="flex-1 h-full">
                <div className="flex items-center justify-end size-full gap-2 pl-6">
                  {protocol.health && (
                    <span
                      className={`font-['Inter',sans-serif] text-[var(--text-sm)] tracking-[-0.2px] ${colorMap[protocol.health.color]}`}
                      style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}
                    >
                      Health {protocol.health.value}
                    </span>
                  )}
                  <span
                    className="font-['Inter',sans-serif] text-foreground text-[var(--text-sm)] text-right tracking-[-0.2px]"
                    style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}
                  >
                    {protocol.totalValue}
                  </span>
                  <motion.div
                    className="shrink-0 size-4"
                    animate={{ rotate: expanded ? 180 : 0 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  >
                    <svg className="block size-full" fill="none" viewBox="0 0 16 16">
                      <path d={svgPaths.p18f1d500} fill="var(--text-tertiary)" />
                    </svg>
                  </motion.div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onCheckedChange?.(!checked);
                    }}
                    className="overflow-clip relative shrink-0 size-5"
                  >
                    <div className={`absolute inset-[10%] rounded-[4px] ${checked ? "bg-accent-pink" : "bg-toggle-off"}`} />
                    <div className={`absolute inset-[17.5%] rounded-[2.6px] shadow-sm ${checked ? "bg-accent-pink" : "bg-background-elevated"}`}>
                      {checked && (
                        <svg className="block size-full" viewBox="0 0 12 12" fill="none">
                          <path d="M2 6L5 9L10 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Collapsible body */}
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              key="body"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={EXPAND_TRANSITION}
              className="w-full overflow-hidden"
            >
              {hasSections ? (
                /* Sectioned layout (e.g. Kamino: Supplied / Borrowed) */
                protocol.sections!.map((section, sIdx) => (
                  <SectionBlock
                    key={sIdx}
                    section={section}
                    checked={checked}
                    checkedRows={checkedRows}
                    onRowCheckedChange={onRowCheckedChange}
                    rowOffset={protocol.sections!.slice(0, sIdx).reduce((sum, s) => sum + s.rows.length, 0)}
                  />
                ))
              ) : (
                /* Standard layout — columns + rows with per-row collapsible details */
                <ColumnsAndRows
                  columns={protocol.columns}
                  rows={protocol.rows}
                  checked={checked}
                  checkedRows={checkedRows}
                  onRowCheckedChange={onRowCheckedChange}
                  rowOffset={0}
                  fallbackDetails={protocol.details}
                />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <div className="absolute border border-border inset-[-1px] pointer-events-none rounded-[7px]" />
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
 * SECTION BLOCK — for protocols with sub-sections
 * e.g. Kamino "Supplied" / "Borrowed"
 * ───────────────────────────────────────────────────────── */

function SectionBlock({
  section,
  checked,
  checkedRows,
  onRowCheckedChange,
  rowOffset,
}: {
  section: ProtocolSection;
  checked: boolean;
  checkedRows?: Set<number>;
  onRowCheckedChange?: (rowIdx: number, checked: boolean) => void;
  rowOffset: number;
}) {
  return (
    <div className="w-full">
      {/* Section sub-header */}
      <div className="bg-background-elevated h-10 relative shrink-0 w-full">
        <div className="absolute border border-border inset-[-1px] pointer-events-none" />
        <div className="flex items-center justify-between px-4 size-full">
          <span
            className="font-['Inter',sans-serif] text-text-secondary text-[var(--text-sm)] tracking-[-0.2px] font-medium"
            style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}
          >
            {section.title}
          </span>
          <span
            className="font-['Inter',sans-serif] text-foreground text-[var(--text-sm)] tracking-[-0.2px]"
            style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}
          >
            {section.value}
          </span>
        </div>
      </div>

      <ColumnsAndRows
        columns={section.columns}
        rows={section.rows}
        checked={checked}
        checkedRows={checkedRows}
        onRowCheckedChange={onRowCheckedChange}
        rowOffset={rowOffset}
        fallbackDetails={section.details}
      />
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
 * COLUMNS + ROWS
 * ───────────────────────────────────────────────────────── */

function ColumnsAndRows({
  columns,
  rows,
  checked,
  checkedRows,
  onRowCheckedChange,
  rowOffset,
  fallbackDetails,
}: {
  columns: string[];
  rows: Position[];
  checked: boolean;
  checkedRows?: Set<number>;
  onRowCheckedChange?: (rowIdx: number, checked: boolean) => void;
  rowOffset: number;
  fallbackDetails?: RowDetails;
}) {
  const [expandedRow, setExpandedRow] = useState<number | null>(null);
  const [hasOpenedRows, setHasOpenedRows] = useState<Set<number>>(new Set());

  const toggleRowExpand = (idx: number) => {
    if (expandedRow === idx) {
      setExpandedRow(null);
    } else {
      setExpandedRow(idx);
      setHasOpenedRows((prev) => new Set(prev).add(idx));
    }
  };

  return (
    <>
      {/* Column headers */}
      {columns.length > 0 && (
        <div className="bg-background-elevated h-9 relative shrink-0 w-full">
          <div className="absolute border border-border inset-[-1px] pointer-events-none" />
          <div className="flex items-center px-4 size-full">
            <div className="flex flex-1 items-center">
              {columns.map((col, idx) => (
                <div
                  key={col}
                  className={`flex items-center shrink-0 ${
                    idx === 0
                      ? "min-w-[250px] w-[250px]"
                      : idx === columns.length - 1
                      ? "flex-1 justify-end"
                      : "w-[170px]"
                  }`}
                >
                  <span
                    className="font-['DM_Mono',monospace] text-text-quaternary text-[var(--text-2xs)] uppercase"
                    style={{ fontFeatureSettings: "'calt' 0, 'liga' 0" }}
                  >
                    {col}
                  </span>
                  {idx === columns.length - 1 && (
                    <div className="shrink-0 size-4">
                      <svg className="block size-full" fill="none" viewBox="0 0 16 16">
                        <path d={svgPaths.p34abe580} fill="var(--text-tertiary)" />
                      </svg>
                    </div>
                  )}
                </div>
              ))}
              <div className="h-5 shrink-0 w-[55px]" />
            </div>
          </div>
        </div>
      )}

      {/* Data rows — each clickable to expand its detail section */}
      {rows.map((row, idx) => {
        const globalIdx = rowOffset + idx;
        const isRowChecked = checkedRows?.has(globalIdx) ?? false;
        const rowDetails = row.details || fallbackDetails;
        const isExpanded = expandedRow === idx;

        return (
          <div key={idx} className="w-full">
            {/* Dark data row */}
            <div
              className={`bg-background-subtle h-14 relative shrink-0 w-full ${rowDetails ? "cursor-pointer hover:bg-[rgba(255,255,255,0.04)]" : ""} transition-colors`}
              onClick={rowDetails ? () => toggleRowExpand(idx) : undefined}
            >
              <div className="flex items-center px-4 py-2 size-full">
                {/* Pool/Market/Token */}
                <div className="flex gap-3 h-full items-center min-w-[250px] w-[250px] shrink-0">
                  {row.tokenIcon && assetIcons[row.tokenIcon] ? (
                    assetIcons[row.tokenIcon]
                  ) : (
                    <div className="shrink-0 size-6 bg-secondary rounded-full" />
                  )}
                  <span
                    className="font-['Inter',sans-serif] text-foreground text-[var(--text-sm)] tracking-[-0.2px] flex-1"
                    style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}
                  >
                    {row.pool || row.market || row.token}
                  </span>
                </div>

                {/* Position pair */}
                {row.positionA && row.positionB && (
                  <div className="flex gap-2 items-center w-[170px] shrink-0">
                    <div className="flex gap-1 items-center">
                      <img alt="" className="shrink-0 size-3.5 rounded-full object-cover" src="/assets/d9b1bb8754e475259f0ad944c0c5164f3ad469d9.png" />
                      <span className="font-['Inter',sans-serif] text-text-secondary text-[var(--text-sm)] tracking-[-0.2px]" style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}>
                        {row.positionA.value}
                      </span>
                    </div>
                    <div className="flex gap-1 items-center">
                      <img alt="" className="shrink-0 size-3.5 object-cover" src="/assets/6374fbea74535462bbd5d5ae0738882526de2f6e.png" />
                      <span className="font-['Inter',sans-serif] text-text-secondary text-[var(--text-sm)] tracking-[-0.2px]" style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}>
                        {row.positionB.value}
                      </span>
                    </div>
                  </div>
                )}

                {/* Side badge */}
                {row.side && (
                  <div className="flex flex-col h-full items-start justify-center w-[170px] shrink-0">
                    <div className={`${bgColorMap[row.sideColor || "success"]} flex items-center justify-center overflow-clip px-2 py-0.5 rounded-full`}>
                      <span className="font-['Inter',sans-serif] text-[var(--text-xs)]" style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}>
                        {row.side}
                      </span>
                    </div>
                  </div>
                )}

                {/* Balance */}
                {row.balance && (
                  <div className="flex flex-col h-full items-start justify-center w-[170px] shrink-0">
                    <span className="font-['Inter',sans-serif] text-foreground text-[var(--text-sm)] tracking-[-0.2px]" style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}>
                      {row.balance}
                    </span>
                  </div>
                )}

                {/* Staked */}
                {row.staked && (
                  <div className="flex flex-col h-full items-start justify-center w-[170px] shrink-0">
                    <span className="font-['Inter',sans-serif] text-foreground text-[var(--text-sm)] tracking-[-0.2px]" style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}>
                      {row.staked}
                    </span>
                  </div>
                )}

                {/* Range badge */}
                {row.rangeBadge && (
                  <div className="flex flex-col h-full items-start justify-center w-[170px] shrink-0">
                    <div className={`${bgColorMap[row.rangeBadge.color]} flex items-center justify-center overflow-clip px-2 py-0.5 rounded-full`}>
                      <span className="font-['Inter',sans-serif] text-[var(--text-xs)]" style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}>
                        {row.rangeBadge.label}
                      </span>
                    </div>
                  </div>
                )}

                {/* Entry→Now */}
                {row.entryNow && (
                  <div className="flex flex-col h-full items-start justify-center w-[170px] shrink-0">
                    <span className="font-['Inter',sans-serif] text-[var(--text-sm)] tracking-[-0.2px]" style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}>
                      <span className="text-text-secondary">{row.entryNow.split("→")[0]}→</span>
                      <span className="text-foreground">{row.entryNow.split("→")[1]}</span>
                    </span>
                  </div>
                )}

                {/* Price change */}
                {row.priceChange && (
                  <div className="flex flex-col h-full items-start justify-center w-[170px] shrink-0">
                    <span className="font-['Inter',sans-serif] text-text-secondary text-[var(--text-sm)] tracking-[-0.2px]" style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}>
                      {row.priceChange.split("(")[0]}
                      {row.priceChange.includes("(") && (
                        <span className={colorMap[row.priceChangeColor || "success"]}>
                          ({row.priceChange.split("(")[1]}
                        </span>
                      )}
                    </span>
                  </div>
                )}

                {/* Fee APR */}
                {row.feeApr && (
                  <div className="flex flex-col h-full items-start justify-center w-[170px] shrink-0">
                    <span className="font-['Inter',sans-serif] text-foreground text-[var(--text-sm)] tracking-[-0.2px]" style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}>
                      {row.feeApr}
                    </span>
                  </div>
                )}

                {/* Liq Price */}
                {row.liqPrice && (
                  <div className="flex flex-col h-full items-start justify-center w-[100px] shrink-0">
                    <span className="font-['Inter',sans-serif] text-foreground text-[var(--text-sm)] tracking-[-0.2px]" style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}>
                      {row.liqPrice}
                    </span>
                  </div>
                )}

                {/* Margin */}
                {row.margin && (
                  <div className="flex flex-col h-full items-end justify-center w-[87px] shrink-0">
                    <span className="font-['Inter',sans-serif] text-foreground text-[var(--text-sm)] tracking-[-0.2px]" style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}>
                      {row.margin}
                    </span>
                  </div>
                )}

                {/* Yield */}
                {row.yield && (
                  <div className="flex flex-col h-full items-start justify-center w-[100px] shrink-0">
                    <span className="font-['Inter',sans-serif] text-foreground text-[var(--text-sm)] tracking-[-0.2px]" style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}>
                      {row.yield}
                    </span>
                  </div>
                )}

                {/* APY */}
                {row.apy && (
                  <div className="flex flex-col h-full items-start justify-center w-[100px] shrink-0">
                    <span className="font-['Inter',sans-serif] text-foreground text-[var(--text-sm)] tracking-[-0.2px]" style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}>
                      {row.apy}
                    </span>
                  </div>
                )}

                {/* Status badge */}
                {row.status && (
                  <div className="flex flex-col h-full items-start justify-center w-[170px] shrink-0">
                    {row.statusColor ? (
                      <div className={`${bgColorMap[row.statusColor]} flex items-center justify-center overflow-clip px-2 py-0.5 rounded-full`}>
                        <span className="font-['Inter',sans-serif] text-[var(--text-xs)]" style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}>
                          {row.status}
                        </span>
                      </div>
                    ) : (
                      <span className="font-['Inter',sans-serif] text-foreground text-[var(--text-sm)] tracking-[-0.2px]" style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}>
                        {row.status}
                      </span>
                    )}
                  </div>
                )}

                {/* Value + change */}
                <div className="flex flex-1 flex-col items-end justify-center">
                  <span className="font-['Inter',sans-serif] text-[var(--text-sm)] text-right tracking-[-0.2px]" style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}>
                    <span className="text-foreground">{row.value} </span>
                    {row.valueChange && (
                      <span className={colorMap[row.valueChangeColor || "success"]}>
                        ({row.valueChange})
                      </span>
                    )}
                  </span>
                </div>

                {/* Share / checkbox */}
                <div className="flex items-center justify-end w-[55px] shrink-0">
                  {checked && onRowCheckedChange ? (
                    <button
                      onClick={(e) => { e.stopPropagation(); onRowCheckedChange(globalIdx, !isRowChecked); }}
                      className="shrink-0 size-5 cursor-pointer"
                    >
                      <div className={`size-full rounded-[4px] flex items-center justify-center transition-colors ${isRowChecked ? "bg-accent-pink" : "bg-toggle-off"}`}>
                        {isRowChecked && (
                          <svg className="size-3" viewBox="0 0 12 12" fill="none">
                            <path d="M2 6L5 9L10 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                      </div>
                    </button>
                  ) : (
                    <div
                      className="bg-background-elevated relative rounded-md shrink-0 cursor-pointer hover:bg-background-subtle transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="flex items-center justify-center overflow-clip p-1 rounded-[inherit]">
                        <div className="shrink-0 size-5">
                          <svg className="block size-full" fill="none" viewBox="0 0 20 20">
                            <path d={svgPaths.p30c16a80} fill="var(--text-secondary)" />
                          </svg>
                        </div>
                      </div>
                      <div className="absolute border border-border inset-0 pointer-events-none rounded-md shadow-elevation-sm" />
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Collapsible lighter grey detail section */}
            <AnimatePresence initial={false}>
              {isExpanded && rowDetails && (
                <motion.div
                  key={`detail-${idx}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={EXPAND_TRANSITION}
                  className="overflow-hidden"
                >
                  <DetailSection details={rowDetails} isVisible={hasOpenedRows.has(idx)} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </>
  );
}

/* ─────────────────────────────────────────────────────────
 * DETAIL SECTION — lighter grey with rolling numbers
 * ───────────────────────────────────────────────────────── */

function DetailSection({
  details,
  isVisible,
}: {
  details: RowDetails;
  isVisible: boolean;
}) {
  const parseNumeric = (
    val: string
  ): { prefix: string; num: number; suffix: string } | null => {
    const match = val.match(/^([^0-9-+]*)([+-]?\d[\d,.]*)(.*)/);
    if (!match) return null;
    const numStr = match[2].replace(/,/g, "");
    const num = parseFloat(numStr);
    if (isNaN(num)) return null;
    return { prefix: match[1], num, suffix: match[3] };
  };

  return (
    <div className="bg-secondary relative shrink-0 w-full">
      <div className="absolute border border-border inset-[-1px] pointer-events-none" />
      <div className="flex flex-col items-start p-4 size-full justify-between gap-3">
        <div className="flex items-center w-full">
          {details.items.map((item, i) => {
            const parsed = parseNumeric(item.value);
            return (
              <div key={i} className="flex flex-col gap-1 items-start justify-center w-[220px] shrink-0">
                <span
                  className="font-['DM_Mono',monospace] text-text-quaternary text-[var(--text-xs)] uppercase"
                  style={{ fontFeatureSettings: "'calt' 0, 'liga' 0" }}
                >
                  {item.label}
                </span>
                {parsed && isVisible ? (
                  <AnimatedNumber
                    value={parsed.num}
                    prefix={parsed.prefix}
                    suffix={parsed.suffix}
                    decimals={parsed.num % 1 === 0 ? 0 : 2}
                    delay={100 + i * 80}
                    className={`font-['Inter',sans-serif] text-[var(--text-sm)] tracking-[-0.2px] ${
                      item.color
                        ? colorMap[item.color as keyof typeof colorMap]
                        : "text-foreground"
                    }`}
                    style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}
                  />
                ) : (
                  <span
                    className={`font-['Inter',sans-serif] text-[var(--text-sm)] tracking-[-0.2px] ${
                      item.color
                        ? colorMap[item.color as keyof typeof colorMap]
                        : "text-foreground"
                    }`}
                    style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}
                  >
                    {item.value}
                  </span>
                )}
              </div>
            );
          })}
          <div className="flex-1 flex flex-col h-full items-end justify-center">
            <button className="bg-foreground flex items-center justify-center overflow-clip px-4 py-1.5 rounded-md cursor-pointer hover:bg-foreground/90 transition-colors">
              <span
                className="font-['Inter',sans-serif] text-background text-[var(--text-sm)] tracking-[-0.2px] font-medium"
                style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}
              >
                {details.action}
              </span>
            </button>
          </div>
        </div>
        <div className="h-0 relative w-full">
          <div className="absolute inset-[-0.5px_0_0_0] border-t border-border" />
        </div>
        <div className="flex items-center justify-between w-full">
          <span
            className="font-['Inter',sans-serif] text-text-quaternary text-[var(--text-xs)]"
            style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}
          >
            {details.date}
          </span>
          <span
            className="font-['Inter',sans-serif] text-text-quaternary text-[var(--text-xs)] text-right"
            style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}
          >
            {details.initiatedBy}
          </span>
        </div>
      </div>
    </div>
  );
}
