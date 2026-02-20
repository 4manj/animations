"use client";
import { useState, useEffect, type MutableRefObject } from "react";
import { motion } from "framer-motion";
import svgPaths from "@/lib/svg-paths";
import { ProtocolCard, type ProtocolData } from "./ProtocolCard";

/* ─────────────────────────────────────────────────────────
 * PROTOCOL CARDS STAGGER
 *
 * When loadStage >= 1, protocol cards stagger in from
 * below, each delayed by CARDS.stagger seconds.
 * ───────────────────────────────────────────────────────── */

/* Protocol card stagger config */
const CARDS = {
  stagger: 0.18,         // seconds between each card (slower cascade)
  offsetY: 24,           // px each card slides up from
  spring: { type: "spring" as const, stiffness: 280, damping: 26 },
};

const portfolioTabs = ["Holdings", "Positions", "Orders", "Transactions", "Agents"] as const;
const filterLabels = ["Type", "Protocol", "By", "PnL", "Date"];
const statusTabs = ["Live (3)", "Closed (1)"];

const activeFilters = [
  { label: "Polymarket", removable: true },
  { label: "By: Manual", removable: true },
  { label: "PnL: Profit", removable: true },
];

const protocols: ProtocolData[] = [
  /* ───── METEORA ───── */
  {
    name: "Meteora",
    icon: "meteora",
    positions: 3,
    totalValue: "$9220",
    type: "dlmm",
    columns: ["Pool", "Position", "Range", "Fee APR", "Value"],
    rows: [
      {
        pool: "SOL-USDC DLMM",
        tokenIcon: "sol-usdc",
        positionA: { icon: "sol", value: "12.50" },
        positionB: { icon: "usdc", value: "3.42K" },
        rangeBadge: { label: "In Range", color: "success" },
        feeApr: "12.3%",
        value: "$6840.00",
        details: {
          items: [
            { label: "Volatile strategy", value: "Spot" },
            { label: "Range", value: "$80-$100" },
            { label: "Fees earned", value: "12.50 SOL + 3.42K USDC" },
          ],
          action: "Withdraw",
          date: "Feb 01, 2026",
          initiatedBy: "Initiated by: Trend Bot",
        },
      },
      {
        pool: "SOL-USDC DLMM",
        tokenIcon: "sol-usdc",
        positionA: { icon: "sol", value: "12.50" },
        positionB: { icon: "usdc", value: "3.42K" },
        rangeBadge: { label: "Out of Range", color: "warning" },
        feeApr: "12.3%",
        value: "$6840.00",
        details: {
          items: [
            { label: "Volatile strategy", value: "Spot" },
            { label: "Range", value: "$80-$100" },
            { label: "Fees earned", value: "12.50 SOL + 3.42K USDC" },
          ],
          action: "Withdraw",
          date: "Feb 01, 2026",
          initiatedBy: "Initiated by: Trend Bot",
        },
      },
    ],
  },

  /* ───── RAYDIUM ───── */
  {
    name: "Raydium",
    icon: "raydium",
    positions: 3,
    totalValue: "$9220",
    type: "dlmm",
    columns: [],
    rows: [],
  },

  /* ───── DRIFT ───── */
  {
    name: "Drift",
    icon: "drift",
    positions: 3,
    totalValue: "$9220",
    health: { value: "34%", color: "warning" },
    type: "perps",
    columns: ["Market", "Side", "Entry→Now", "Liq Price", "Margin", "Value"],
    rows: [
      {
        market: "SOL-PERP",
        tokenIcon: "sol-perp",
        side: "Long 3x",
        sideColor: "success",
        entryNow: "$240.00→ $291.06",
        liqPrice: "$212.4",
        margin: "$15.4",
        value: "$6840.00",
        valueChange: "+21.3%",
        valueChangeColor: "success",
        details: {
          items: [
            { label: "PNL", value: "$200 (+2.45%)", color: "success" },
            { label: "Funding Rate", value: "+2.45%", color: "success" },
            { label: "Sub Account", value: "Account 1" },
          ],
          action: "Close positions",
          date: "Feb 01, 2026",
          initiatedBy: "Initiated by: Trend Bot",
        },
      },
      {
        market: "BTC-PERP",
        tokenIcon: "btc-perp",
        side: "Short 5x",
        sideColor: "destructive",
        entryNow: "$240.00→ $291.06",
        liqPrice: "$198.4",
        margin: "$15.4",
        value: "$6840.00",
        valueChange: "+21.3%",
        valueChangeColor: "destructive",
        details: {
          items: [
            { label: "PNL", value: "$200 (+2.45%)", color: "success" },
            { label: "Funding Rate", value: "+2.45%", color: "success" },
            { label: "Sub Account", value: "Account 1" },
          ],
          action: "Close positions",
          date: "Feb 01, 2026",
          initiatedBy: "Initiated by: Trend Bot",
        },
      },
    ],
  },

  /* ───── HYPERLIQUID ───── */
  {
    name: "Hyperliquid",
    icon: "hyperliquid",
    positions: 3,
    totalValue: "$9220",
    type: "perps",
    columns: ["Market", "Side", "Entry→Now", "Liq Price", "Margin", "Value"],
    rows: [
      {
        market: "SOL-PERP",
        tokenIcon: "sol-perp",
        side: "Long 3x",
        sideColor: "success",
        entryNow: "$240.00→ $291.06",
        liqPrice: "$212.4",
        margin: "$15.4",
        value: "$6840.00",
        valueChange: "+21.3%",
        valueChangeColor: "success",
        details: {
          items: [
            { label: "PNL", value: "$200 (+2.45%)", color: "success" },
            { label: "Funding Rate", value: "+2.45%", color: "success" },
            { label: "Sub Account", value: "Account 1" },
          ],
          action: "Close positions",
          date: "Feb 01, 2026",
          initiatedBy: "Initiated by: Trend Bot",
        },
      },
      {
        market: "BTC-PERP",
        tokenIcon: "btc-perp",
        side: "Short 5x",
        sideColor: "destructive",
        entryNow: "$240.00→ $291.06",
        liqPrice: "$198.4",
        margin: "$15.4",
        value: "$6840.00",
        valueChange: "+21.3%",
        valueChangeColor: "destructive",
        details: {
          items: [
            { label: "PNL", value: "$200 (+2.45%)", color: "success" },
            { label: "Funding Rate", value: "+2.45%", color: "success" },
            { label: "Sub Account", value: "Account 1" },
          ],
          action: "Close positions",
          date: "Feb 01, 2026",
          initiatedBy: "Initiated by: Trend Bot",
        },
      },
    ],
  },

  /* ───── KAMINO (sectioned: Supplied + Borrowed) ───── */
  {
    name: "Kamino",
    icon: "kamino",
    positions: 3,
    totalValue: "$9220",
    health: { value: "74%", color: "success" },
    type: "lending",
    columns: [],
    rows: [],
    sections: [
      {
        title: "Supplied",
        value: "$9,100",
        columns: ["Token", "Balance", "Price/24h\u0394", "Yield", "Value"],
        rows: [
          {
            token: "USDC",
            tokenIcon: "usdc",
            balance: "10K USDC",
            priceChange: "$1",
            yield: "8.20%",
            value: "$6840.00",
            valueChange: "+21.3%",
            valueChangeColor: "success",
          },
          {
            token: "SOL",
            tokenIcon: "sol",
            balance: "14.50 SOL",
            priceChange: "$80.23",
            yield: "8.20%",
            value: "$6840.00",
            valueChange: "-21.3%",
            valueChangeColor: "destructive",
          },
        ],
        details: {
          items: [
            { label: "Interest earned", value: "$200", color: "success" },
          ],
          action: "Withdraw",
          date: "Feb 01, 2026",
          initiatedBy: "Initiated by: Trend Bot",
        },
      },
      {
        title: "Borrowed",
        value: "$100",
        columns: ["Token", "Balance", "Price/24h\u0394", "Yield", "Value"],
        rows: [
          {
            token: "USDC",
            tokenIcon: "usdc",
            balance: "10K USDC",
            priceChange: "$1 (+21.3%)",
            priceChangeColor: "success",
            yield: "8.20%",
            value: "$6840.00",
            valueChange: "+21.3%",
            valueChangeColor: "success",
          },
          {
            token: "SOL",
            tokenIcon: "sol",
            balance: "14.50 SOL",
            priceChange: "$80.23 (+21.3%)",
            priceChangeColor: "success",
            yield: "8.20%",
            value: "$6840.00",
            valueChange: "-21.3%",
            valueChangeColor: "destructive",
          },
        ],
        details: {
          items: [
            { label: "Interest paid", value: "$200" },
          ],
          action: "Repay",
          date: "Feb 01, 2026",
          initiatedBy: "Initiated by: Trend Bot",
        },
      },
    ],
  },

  /* ───── LULO (sectioned: Supplied) ───── */
  {
    name: "Lulo",
    icon: "lulo",
    positions: 3,
    totalValue: "$9100",
    type: "lending",
    columns: [],
    rows: [],
    sections: [
      {
        title: "Supplied",
        value: "$9,100",
        columns: ["Token", "Balance", "Price/24h\u0394", "Yield", "Value"],
        rows: [
          {
            token: "SOL",
            tokenIcon: "sol",
            balance: "14.50 SOL",
            priceChange: "$80.23 (+21.3%)",
            priceChangeColor: "success",
            yield: "8.20%",
            value: "$6840.00",
            valueChange: "-21.3%",
            valueChangeColor: "destructive",
          },
        ],
        details: {
          items: [
            { label: "Interest earned", value: "$200", color: "success" },
          ],
          action: "Withdraw",
          date: "Feb 01, 2026",
          initiatedBy: "Initiated by: Trend Bot",
        },
      },
    ],
  },

  /* ───── SANCTUM ───── */
  {
    name: "Sanctum",
    icon: "sanctum",
    positions: 1,
    totalValue: "$4580.00",
    type: "staking",
    columns: ["Token", "Staked", "Price/24h\u0394", "APY 24h", "Value"],
    rows: [
      {
        token: "INF Staking",
        tokenIcon: "inf-staking",
        staked: "15.20 INF Staking",
        priceChange: "$80.23 (+21.3%)",
        priceChangeColor: "success",
        apy: "8.20%",
        value: "$4580.00",
        valueChange: "-2.3%",
        valueChangeColor: "destructive",
        details: {
          items: [
            { label: "Rewards", value: "+18.50", color: "success" },
          ],
          action: "Unstake",
          date: "Feb 01, 2026",
          initiatedBy: "Initiated by: Trend Bot",
        },
      },
    ],
  },

  /* ───── POLYMARKET ───── */
  {
    name: "Polymarket",
    icon: "polymarket",
    positions: 1,
    totalValue: "$4580.00",
    type: "prediction",
    columns: ["Market", "Side", "Avg→Now", "Status", "Value"],
    rows: [
      {
        market: "Will Trump release the Epstein files by November 30?",
        tokenIcon: "msol",
        side: "YES > $00",
        sideColor: "success",
        entryNow: "$0E→ $4E",
        status: "Live",
        statusColor: "success",
        value: "$4580.00",
        valueChange: "-2.3%",
        valueChangeColor: "destructive",
        details: {
          items: [
            { label: "Bet", value: "$00 → $50" },
            { label: "Volume 24H", value: "$23.24M" },
            { label: "Ends At", value: "24 July 2025" },
          ],
          action: "Sell",
          date: "Feb 01, 2026",
          initiatedBy: "Initiated by: Trend Bot",
        },
      },
      {
        market: "Will Trump release the Epstein files by November 30?",
        tokenIcon: "msol",
        side: "YES > $00",
        sideColor: "success",
        entryNow: "$0E→ $4E",
        status: "Redeemable",
        statusColor: "warning",
        value: "$4580.00",
        valueChange: "-2.3%",
        valueChangeColor: "destructive",
        details: {
          items: [
            { label: "Bet", value: "$00 → $50" },
            { label: "Volume 24H", value: "$23.24M" },
            { label: "Ends At", value: "24 July 2025" },
          ],
          action: "Sell",
          date: "Feb 01, 2026",
          initiatedBy: "Initiated by: Trend Bot",
        },
      },
      {
        market: "Will Trump release the Epstein files by November 30?",
        tokenIcon: "msol",
        side: "YES > $00",
        sideColor: "success",
        entryNow: "$0E→ $4E",
        status: "Expired",
        value: "$4580.00",
        valueChange: "-2.3%",
        valueChangeColor: "destructive",
        details: {
          items: [
            { label: "Bet", value: "$00 → $50" },
            { label: "Volume 24H", value: "$23.24M" },
            { label: "Ends At", value: "24 July 2025" },
          ],
          action: "Sell",
          date: "Feb 01, 2026",
          initiatedBy: "Initiated by: Trend Bot",
        },
      },
    ],
  },
];

export function PositionsSection({ loadStage = 1, onSelectionChange, clearSelectionRef }: {
  loadStage?: number;
  onSelectionChange?: (count: number) => void;
  clearSelectionRef?: MutableRefObject<(() => void) | null>;
}) {
  const [activeTab, setActiveTab] = useState<string>("Positions");
  const [activeStatusTab, setActiveStatusTab] = useState("Live (3)");
  const [filters, setFilters] = useState(activeFilters);

  // Single protocol selection — only one at a time
  const [selectedProtocol, setSelectedProtocol] = useState<string | null>(null);
  // Track checked rows within the selected protocol
  const [checkedRows, setCheckedRows] = useState<Set<number>>(new Set());

  const toggleProtocol = (name: string, checked: boolean) => {
    if (checked) {
      setSelectedProtocol(name);
      const proto = protocols.find((p) => p.name === name);
      // Count all rows (including section rows)
      let totalRows = 0;
      if (proto?.sections) {
        totalRows = proto.sections.reduce((sum, s) => sum + s.rows.length, 0);
      } else if (proto) {
        totalRows = proto.rows.length;
      }
      const allRows = new Set(Array.from({ length: totalRows }, (_, i) => i));
      setCheckedRows(allRows);
      onSelectionChange?.(allRows.size);
    } else {
      setSelectedProtocol(null);
      setCheckedRows(new Set());
      onSelectionChange?.(0);
    }
  };

  const toggleRow = (rowIdx: number, checked: boolean) => {
    setCheckedRows((prev) => {
      const next = new Set(prev);
      if (checked) next.add(rowIdx); else next.delete(rowIdx);
      onSelectionChange?.(next.size);
      if (next.size === 0) setSelectedProtocol(null);
      return next;
    });
  };

  const clearSelection = () => {
    setSelectedProtocol(null);
    setCheckedRows(new Set());
    onSelectionChange?.(0);
  };

  useEffect(() => {
    if (clearSelectionRef) clearSelectionRef.current = clearSelection;
  });

  const removeFilter = (label: string) => {
    setFilters(filters.filter((f) => f.label !== label));
  };

  return (
    <div className="w-full">
      {/* Portfolio tab menu */}
      <div className="bg-background-elevated relative shrink-0 w-full">
        <div className="absolute border-border border-b inset-0 pointer-events-none" />
        <div className="flex gap-6 items-start pb-2 pt-3 px-6 w-full">
          {portfolioTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative flex gap-1.5 items-center justify-center font-['Inter',sans-serif] text-[var(--text-sm)] text-center tracking-[-0.2px] transition-colors ${
                activeTab === tab ? "text-foreground" : "text-text-secondary hover:text-foreground"
              }`}
              style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}
            >
              {tab}
              {activeTab === tab && (
                <div className="absolute bottom-[-8px] left-0 right-0 flex items-center justify-center h-0">
                  <div className="h-px w-full bg-accent-pink" />
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Positions header + filters */}
      <div className="flex flex-col gap-3 items-center px-6 w-full mt-6" style={{ fontSize: 14 }}>
        <div className="flex flex-col gap-3 items-start w-full">
          {/* Title + controls */}
          <div className="flex items-center justify-between w-full">
            <div className="flex gap-4 items-center">
              <span className="font-['Inter',sans-serif] text-foreground text-[14px] tracking-[-0.4px] font-medium" style={{ fontFeatureSettings: "'calt' 0, 'liga' 0" }}>
                Positions
              </span>
            </div>

            {/* Filter buttons + status toggle */}
            <div className="flex gap-3 items-center">
              <div className="bg-background-elevated relative rounded-md shrink-0">
                <div className="flex items-start overflow-clip rounded-[inherit]">
                  {filterLabels.map((label) => (
                    <button key={label} className="relative shrink-0 cursor-pointer hover:bg-background-subtle transition-colors">
                      <div className="flex gap-1.5 items-center justify-center overflow-clip px-3 py-1.5 rounded-[inherit]">
                        <span className="font-['Inter',sans-serif] text-text-secondary text-[var(--text-sm)] tracking-[-0.2px]" style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}>
                          {label}
                        </span>
                        <div className="shrink-0 size-5">
                          <svg className="block size-full" fill="none" viewBox="0 0 20 20">
                            <path d={svgPaths.p2c6f4a00} fill="var(--text-secondary)" />
                          </svg>
                        </div>
                      </div>
                      <div className="absolute border border-border inset-[-0.5px] pointer-events-none" />
                    </button>
                  ))}
                </div>
                <div className="absolute border border-border inset-0 pointer-events-none rounded-md" />
              </div>
              <div className="bg-background-elevated relative rounded-md shrink-0">
                <div className="flex items-start overflow-clip rounded-[inherit]">
                  {statusTabs.map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveStatusTab(tab)}
                      className={`relative shrink-0 px-3.5 py-1.5 text-[var(--text-sm)] font-['Inter',sans-serif] tracking-[-0.2px] transition-colors ${
                        activeStatusTab === tab ? "text-foreground" : "text-text-secondary hover:text-foreground"
                      }`}
                      style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}
                    >
                      {tab}
                      <div className="absolute border border-border inset-[-0.5px] pointer-events-none" />
                    </button>
                  ))}
                </div>
                <div className="absolute border border-border inset-0 pointer-events-none rounded-md" />
              </div>
            </div>
          </div>

          {/* Active filters */}
          {filters.length > 0 && (
            <div className="flex gap-2.5 h-8 items-center">
              <span className="font-['Inter',sans-serif] text-text-tertiary text-[var(--text-xs)]" style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}>
                Active:
              </span>
              {filters.map((filter) => (
                <div
                  key={filter.label}
                  className="bg-text-secondary/10 flex gap-0.5 items-center justify-center overflow-clip pl-2 pr-1 py-0.5 rounded-full cursor-pointer hover:bg-text-secondary/20 transition-colors"
                >
                  <span className="font-['Inter',sans-serif] text-text-tertiary text-[var(--text-xs)]" style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}>
                    {filter.label}
                  </span>
                  <button onClick={() => removeFilter(filter.label)} className="shrink-0 size-4">
                    <svg className="block size-full" fill="none" viewBox="0 0 16 16">
                      <path d={svgPaths.p22d91000} fill="var(--text-tertiary)" />
                    </svg>
                  </button>
                </div>
              ))}
              <button
                onClick={() => setFilters([])}
                className="font-['Inter',sans-serif] text-text-secondary text-[var(--text-xs)] hover:text-foreground transition-colors cursor-pointer"
                style={{ fontFeatureSettings: "'ss11', 'calt' 0, 'liga' 0" }}
              >
                Clear All
              </button>
            </div>
          )}
        </div>

        {/* Protocol cards — staggered entrance */}
        <div className="flex flex-col gap-6 items-start w-full" style={{ fontSize: 14 }}>
          {protocols.map((protocol, i) => (
            <motion.div
              key={protocol.name}
              className="w-full"
              initial={{ opacity: 0, y: CARDS.offsetY }}
              animate={{
                opacity: loadStage >= 1 ? 1 : 0,
                y:       loadStage >= 1 ? 0 : CARDS.offsetY,
              }}
              transition={{ ...CARDS.spring, delay: i * CARDS.stagger }}
            >
              <ProtocolCard
                protocol={protocol}
                checked={selectedProtocol === protocol.name}
                onCheckedChange={(checked) => toggleProtocol(protocol.name, checked)}
                checkedRows={selectedProtocol === protocol.name ? checkedRows : undefined}
                onRowCheckedChange={selectedProtocol === protocol.name ? toggleRow : undefined}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
