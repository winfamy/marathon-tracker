"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { UpgradeCard, type UpgradeCardProps } from "./UpgradeCard";

export type GridCell =
  | ({ type: "upgrade" } & UpgradeCardProps)
  | { type: "spacer" };

export interface UpgradeGridProps {
  cells: GridCell[];
  onToggleCompleted?: (cellIndex: number, upgradeIndex: number) => void;
}

const COLS = 6;

function nextTarget(cells: GridCell[], from: number, dir: "left" | "right" | "up" | "down"): number {
  let i = from;
  while (true) {
    if (dir === "left")       { if (i % COLS === 0) return -1; i--; }
    else if (dir === "right") { if (i % COLS === COLS - 1) return -1; i++; }
    else if (dir === "up")    { i -= COLS; }
    else                      { i += COLS; }
    if (i < 0 || i >= cells.length) return -1;
    if (cells[i].type === "upgrade") return i;
  }
}

export function UpgradeGrid({ cells, onToggleCompleted }: UpgradeGridProps) {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const firstUpgradeIdx = cells.findIndex(c => c.type === "upgrade");
  const [openIdx, setOpenIdx] = useState<number | null>(firstUpgradeIdx >= 0 ? firstUpgradeIdx : null);

  // Focus the first card on mount — arrow-key navigation requires a focused
  // card. Tab switches remount the grid (keyed by tab label in TabView), so
  // mount-only is enough; re-running on every `cells` change would reset the
  // focused card whenever an upgrade is toggled.
  useEffect(() => {
    if (firstUpgradeIdx >= 0) cardRefs.current[firstUpgradeIdx]?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLDivElement>) => {
    const dirs: Record<string, "left" | "right" | "up" | "down"> = {
      ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down",
    };
    const dir = dirs[e.key];
    if (!dir) return;

    const active = document.activeElement as HTMLElement | null;
    const focusedIdx = cardRefs.current.findIndex(r => r === active);
    if (focusedIdx === -1) return;

    const targetIdx = nextTarget(cells, focusedIdx, dir);
    if (targetIdx === -1) return;

    e.preventDefault();

    // Carry the open modal to the target card
    setOpenIdx(prev => prev === focusedIdx ? targetIdx : prev);
    cardRefs.current[targetIdx]?.focus();
  }, [cells]);

  return (
    <div
      onKeyDown={handleKeyDown}
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${COLS}, 130px)`,
        gridTemplateRows: "repeat(4, auto)",
        gap: 14,
        fontFamily: "var(--font-mono, monospace)",
      }}
    >
      {cells.map((cell, i) => {
        if (cell.type === "spacer") {
          cardRefs.current[i] = null;
          return <div key={i} style={{ width: 130 }} />;
        }
        const { type: _type, ...cardProps } = cell;
        return (
          <UpgradeCard
            key={i}
            ref={(node) => { cardRefs.current[i] = node; }}
            controlledOpen={openIdx === i}
            onOpenChange={(open) => setOpenIdx(open ? i : null)}
            {...cardProps}
            onToggleCompleted={(upgradeIdx) => onToggleCompleted?.(i, upgradeIdx)}
          />
        );
      })}
    </div>
  );
}
