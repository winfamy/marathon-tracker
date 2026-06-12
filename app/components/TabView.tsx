"use client";

import { useState, useEffect, useCallback, useSyncExternalStore } from "react";
import { UpgradeGrid, type GridCell } from "./UpgradeGrid";
import { SalvageTable } from "./SalvageTable";

export interface TabDef {
  label: string;
  cells: GridCell[];
}

const STORAGE_KEY = "marathon-upgrade-tracker:tabs:v1";

// The static data stays the source of truth for tab/cell/upgrade structure;
// only `completed` flags are taken from storage, and only when the upgrade at
// the same position still has the same name (so edits to the data files
// aren't shadowed by stale saves).
function mergeStoredCompletion(tabs: TabDef[], stored: unknown): TabDef[] {
  if (!Array.isArray(stored)) return tabs;
  return tabs.map(tab => {
    const storedTab = (stored as TabDef[]).find(t => t?.label === tab.label);
    if (!Array.isArray(storedTab?.cells)) return tab;
    return {
      ...tab,
      cells: tab.cells.map((cell, c) => {
        const storedCell = storedTab.cells[c];
        if (cell.type !== "upgrade" || storedCell?.type !== "upgrade") return cell;
        return {
          ...cell,
          upgrades: cell.upgrades.map((u, i) => {
            const storedUpgrade = storedCell.upgrades?.[i];
            return storedUpgrade?.name === u.name
              ? { ...u, completed: !!storedUpgrade.completed }
              : u;
          }),
        };
      }),
    };
  });
}

function loadStoredTabs(tabs: TabDef[]): TabDef[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? mergeStoredCompletion(tabs, JSON.parse(raw)) : tabs;
  } catch {
    // unavailable storage / corrupt JSON — fall back to the static data
    return tabs;
  }
}

const emptySubscribe = () => () => {};

export function TabView({ tabs }: { tabs: TabDef[] }) {
  const [active, setActive] = useState(0);
  const [tabState, setTabState] = useState(() =>
    typeof window === "undefined" ? tabs : loadStoredTabs(tabs),
  );

  // False during SSR and the hydration render, true right after — the first
  // client render must show the static defaults the server rendered, then we
  // can swap in the localStorage state
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const visibleTabs = hydrated ? tabState : tabs;

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tabState));
    } catch {
      // storage may be unavailable (private mode, quota) — state still works in-memory
    }
  }, [tabState]);

  const toggleCompleted = useCallback(
    (tabIdx: number, cellIdx: number, upgradeIdx: number) => {
      setTabState(prev =>
        prev.map((tab, t) =>
          t !== tabIdx
            ? tab
            : {
                ...tab,
                cells: tab.cells.map((cell, c) =>
                  c !== cellIdx || cell.type !== "upgrade"
                    ? cell
                    : {
                        ...cell,
                        upgrades: cell.upgrades.map((u, i) =>
                          i !== upgradeIdx ? u : { ...u, completed: !u.completed },
                        ),
                      },
                ),
              },
        ),
      );
    },
    [],
  );

  const cycle = useCallback(
    (delta: number) => setActive(i => (i + delta + tabs.length) % tabs.length),
    [tabs.length],
  );

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key !== "Tab") return;
      e.preventDefault();
      cycle(e.shiftKey ? -1 : 1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cycle]);

  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: 20 }}>
      <div
        role="tablist"
        aria-orientation="vertical"
        style={{ display: "flex", flexDirection: "column", gap: 6, paddingTop: 2 }}
      >
        {tabs.map((tab, i) => (
          <button
            key={tab.label}
            role="tab"
            aria-selected={i === active}
            tabIndex={-1}
            onClick={() => setActive(i)}
            style={{
              writingMode: "vertical-rl",
              transform: "rotate(180deg)",
              padding: "14px 7px",
              background: i === active ? "#1c1e26" : "transparent",
              border: `1px solid ${i === active ? "#3a3d4a" : "transparent"}`,
              borderRadius: 4,
              color: i === active ? "#c8cad4" : "#484b5a",
              fontFamily: "var(--font-mono, monospace)",
              fontSize: 11,
              cursor: "pointer",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              transition: "color 0.1s, border-color 0.1s, background 0.1s",
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {/* Keyed on `hydrated` so the grid remounts once the localStorage
          completion state swaps in — cards derive their default active
          upgrade from `completed` flags at mount */}
      <UpgradeGrid
        key={`${hydrated}:${visibleTabs[active].label}`}
        cells={visibleTabs[active].cells}
        onToggleCompleted={(cellIdx, upgradeIdx) =>
          toggleCompleted(active, cellIdx, upgradeIdx)
        }
      />
      <SalvageTable tabs={visibleTabs} />
    </div>
  );
}
