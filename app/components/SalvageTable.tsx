"use client";

import { Rarity, SALVAGE, SalvageType } from "../types/salvage";
import { RARITY_COLOR } from "./SalvageList";
import type { TabDef } from "./TabView";

export interface SalvageTableProps {
  tabs: TabDef[];
}

// Sums salvage across every non-completed upgrade in every tab.
function totalSalvage(tabs: TabDef[]): Map<SalvageType, number> {
  const totals = new Map<SalvageType, number>();
  for (const tab of tabs) {
    for (const cell of tab.cells) {
      if (cell.type !== "upgrade") continue;
      for (const upgrade of cell.upgrades) {
        if (upgrade.completed) continue;
        for (const { type, quantity } of upgrade.salvageItems ?? []) {
          totals.set(type, (totals.get(type) ?? 0) + (quantity ?? 0));
        }
      }
    }
  }
  return totals;
}

const fmt = new Intl.NumberFormat("en-US");

const RARITY_RANK = new Map(Object.values(Rarity).map((r, i) => [r, i]));

export function SalvageTable({ tabs }: SalvageTableProps) {
  const totals = totalSalvage(tabs);
  // Sorted by rarity (Grey first), enum declaration order within a rarity
  const types = Object.values(SalvageType)
    .filter((t) => totals.has(t))
    .sort(
      (a, b) =>
        RARITY_RANK.get(SALVAGE[a].rarity)! - RARITY_RANK.get(SALVAGE[b].rarity)!,
    );
  if (types.length === 0) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: "#0d0e12",
        borderTop: "1px solid #1e2028",
        padding: "10px 48px",
        display: "flex",
        alignItems: "center",
        flexWrap: "wrap",
        columnGap: 18,
        rowGap: 8,
        fontFamily: "var(--font-mono, monospace)",
      }}
    >
      <span
        style={{
          color: "#484b5a",
          fontSize: 10,
          fontWeight: 700,
          letterSpacing: "0.16em",
          textTransform: "uppercase",
          marginRight: 6,
        }}
      >
        Salvage Needed
      </span>
      {types.map((type) => {
        const item = SALVAGE[type];
        const color = RARITY_COLOR[item.rarity];
        return (
          <div
            key={type}
            title={item.name}
            style={{ display: "flex", alignItems: "center", gap: 5 }}
          >
            {item.icon ? (
              <img
                src={item.icon}
                alt={item.name}
                width={18}
                height={18}
                style={{
                  objectFit: "contain",
                  flexShrink: 0,
                  imageRendering: "pixelated",
                }}
              />
            ) : (
              <div
                style={{
                  width: 18,
                  height: 18,
                  background: color,
                  flexShrink: 0,
                }}
              />
            )}
            <span style={{ color, fontSize: 11, letterSpacing: "0.04em" }}>
              {fmt.format(totals.get(type)!)}
            </span>
          </div>
        );
      })}
    </div>
  );
}
