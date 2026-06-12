"use client";

import { SALVAGE, SalvageEntry, Rarity } from "../types/salvage";

export const RARITY_COLOR: Record<Rarity, string> = {
  [Rarity.Grey]: "#6b7282",
  [Rarity.Green]: "#7fff6e",
  [Rarity.Blue]: "#74c0fc",
  [Rarity.Purple]: "#d4a0f8",
  [Rarity.Gold]: "#fffb00",
};

export interface SalvageListProps {
  items: SalvageEntry[];
}

export function SalvageList({ items }: SalvageListProps) {
  if (items.length === 0) return null;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {items.map(({ type, quantity }, i) => {
        const item = SALVAGE[type];
        const color = RARITY_COLOR[item.rarity];
        return (
          <div
            key={i}
            style={{ display: "flex", alignItems: "center", gap: 8 }}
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
            <span
              style={{
                flex: 1,
                color,
                fontSize: 10,
                letterSpacing: "0.06em",
                fontFamily: "var(--font-mono, monospace)",
              }}
            >
              {item.name}
            </span>
            {quantity !== undefined && (
              <span
                style={{
                  color: "#4a4e60",
                  fontSize: 10,
                  fontFamily: "var(--font-mono, monospace)",
                }}
              >
                {new Intl.NumberFormat("en-US").format(quantity)}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}
