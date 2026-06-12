"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { SalvageList } from "./SalvageList";
import { type SalvageEntry } from "../types/salvage";

export interface UpgradeStat {
  label: string;
  value: string;
}

export interface Upgrade {
  name: string;
  rank?: number;
  completed?: boolean;
  description?: string;
  stats?: UpgradeStat[];
  icon?: React.ReactNode;
  vip?: boolean;
  salvageItems?: SalvageEntry[];
}

export interface UpgradeCardProps {
  upgrades: Upgrade[];
  category?: string;
  rank?: number;
  ref?: React.Ref<HTMLDivElement>;
  controlledOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  onToggleCompleted?: (upgradeIndex: number) => void;
}

function DefaultIcon({ active, completed }: { active: boolean; completed: boolean }) {
  return (
    <svg
      width="31"
      height="31"
      viewBox="0 0 24 24"
      fill="none"
      style={{
        color: active ? "#7fff6e" : completed ? "#4a7a45" : "#2e3140",
        transition: "color 0.15s",
      }}
    >
      <rect
        x="2"
        y="7"
        width="20"
        height="13"
        rx="1"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <line
        x1="12"
        y1="12"
        x2="12"
        y2="16"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <line
        x1="10"
        y1="14"
        x2="14"
        y2="14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function UpgradeCard({
  upgrades,
  category,
  rank = 0,
  ref: forwardedRef,
  controlledOpen,
  onOpenChange,
  onToggleCompleted,
}: UpgradeCardProps) {
  // Default to the next tier to work on (lowest non-completed); show the
  // top tier when all are completed.
  const [index, setIndex] = useState(() => {
    const next = upgrades.findIndex((u) => !u.completed);
    return next === -1 ? upgrades.length - 1 : next;
  });
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen ?? internalOpen;
  const setOpen = useCallback(
    (next: boolean) => {
      if (onOpenChange) onOpenChange(next);
      else setInternalOpen(next);
    },
    [onOpenChange],
  );
  const cardRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const mergedRef = useCallback(
    (node: HTMLDivElement | null) => {
      (cardRef as { current: HTMLDivElement | null }).current = node;
      if (typeof forwardedRef === "function") forwardedRef(node);
      else if (forwardedRef)
        (forwardedRef as { current: HTMLDivElement | null }).current = node;
    },
    [forwardedRef],
  );

  const current = upgrades[index];
  const multi = upgrades.length > 1;
  const isCompleted = current.completed ?? false;
  const isVip = current.vip ?? false;
  const toggleCompleted = useCallback(() => {
    onToggleCompleted?.(index);
    if (!isCompleted && index < upgrades.length - 1) {
      setIndex((i) => i + 1);
    }
  }, [index, isCompleted, upgrades.length, onToggleCompleted]);

  const prev = useCallback(() => {
    setIndex((i) => Math.max(0, i - 1));
  }, []);

  const next = useCallback(() => {
    setIndex((i) => Math.min(upgrades.length - 1, i + 1));
  }, [upgrades.length]);

  // A/D hotkeys + Escape when modal is open
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "a") {
        e.preventDefault();
        prev();
      }
      if (e.key.toLowerCase() === "d") {
        e.preventDefault();
        next();
      }
      if (e.key.toLowerCase() === "x") {
        e.preventDefault();
        toggleCompleted();
      }
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, prev, next, toggleCompleted]);

  // Close when clicking outside the card or modal panel
  useEffect(() => {
    if (!open) return;
    const onMouseDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        !cardRef.current?.contains(target) &&
        !modalRef.current?.contains(target)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onMouseDown);
    return () => document.removeEventListener("mousedown", onMouseDown);
  }, [open]);

  return (
    <>
      {/* Compact card — div avoids nested-button violation from the chevrons */}
      {/* Square card — everything lives inside */}
      <div
        ref={mergedRef}
        role="button"
        tabIndex={0}
        onClick={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setOpen(!open);
          }
          if (!open && e.key.toLowerCase() === "a") {
            e.preventDefault();
            prev();
          }
          if (!open && e.key.toLowerCase() === "d") {
            e.preventDefault();
            next();
          }
          if (!open && e.key.toLowerCase() === "x") {
            e.preventDefault();
            toggleCompleted();
          }
        }}
        data-modal-open={open ? "true" : undefined}
        style={{
          position: "relative",
          display: "inline-block",
          cursor: "pointer",
          outline: "none",
          userSelect: "none",
          WebkitUserSelect: "none",
        }}
      >
        {/* VIP prismatic border — sits behind the card square */}
        {isVip && (
          <div
            className="ug-vip-border"
            style={{
              position: "absolute",
              inset: -4,
              background:
                "linear-gradient(135deg, #ff6ec7 0%, #ffa94d 20%, #ffe066 40%, #51cf66 60%, #74c0fc 80%, #cc5de8 100%)",
              zIndex: 0,
            }}
          />
        )}

        {/* The square */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            width: 130,
            background: "#161820",
            border: `2px solid ${open ? "#7fff6e" : isCompleted ? "#2a4a2a" : "#1e2130"}`,
            boxShadow: open
              ? "0 0 14px 3px #7fff6e44, inset 0 0 10px #7fff6e18"
              : "none",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
            padding: "19px 10px 17px",
            transition: "border-color 0.15s, box-shadow 0.15s",
            fontFamily: "var(--font-mono, monospace)",
          }}
        >
          {/* VIP star — top-left, shown when card is active/open */}
          {isVip && open && (
            <svg
              className="ug-vip-star"
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="#d4a0f8"
              style={{ position: "absolute", top: 6, left: 6 }}
            >
              <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
            </svg>
          )}

          {/* Completed badge */}
          {isCompleted && (
            <div
              style={{
                position: "absolute",
                top: 5,
                right: 6,
                color: "#4a7a45",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.05em",
                fontFamily: "var(--font-mono, monospace)",
              }}
            >
              ✓
            </div>
          )}

          {current.icon ? (
            <span
              style={{
                color: open ? "#7fff6e" : isCompleted ? "#4a7a45" : "#2e3140",
                transition: "color 0.15s",
              }}
            >
              {current.icon}
            </span>
          ) : (
            <DefaultIcon active={open} completed={isCompleted} />
          )}

          <span
            style={{
              color: isCompleted ? "#4a7a45" : "#e8eaf0",
              fontSize: 11,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              transition: "color 0.15s",
              textAlign: "center",
              lineHeight: 1.3,
              height: "calc(11px * 1.3 * 2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            {current.name}
          </span>

          <span style={{ color: "#2a2d3d", fontSize: 11 }}>
            {isVip ? "VIP " : ""}Rank {current.rank ?? rank}
          </span>

          {/* Always rendered so single-upgrade cards have the same height */}
          <div style={{ display: "flex", gap: 4, height: 5 }}>
            {multi &&
              upgrades.map((upg, i) => {
                const focused = i === index;
                const comp = upg.completed ?? false;
                const isLast = i === upgrades.length - 1;
                const pipVip = upg.vip ?? false;
                const color =
                  pipVip && focused
                    ? "#f0d8ff"
                    : comp && (isLast || !focused)
                      ? "#7fff6e"
                      : focused
                        ? "#e8eaf0"
                        : "#2a2d3d";
                const bg =
                  pipVip && focused
                    ? "#f0d8ff"
                    : comp && (isLast || !focused)
                      ? "#7fff6e"
                      : focused
                        ? "#e8eaf0"
                        : "transparent";
                return (
                  <div
                    key={i}
                    className={pipVip && focused ? "ug-vip-pip" : undefined}
                    style={{
                      width: 5,
                      height: 5,
                      background: bg,
                      border: `1px solid ${color}`,
                      transition: pipVip
                        ? "none"
                        : "background 0.15s, border-color 0.15s",
                    }}
                  />
                );
              })}
          </div>
        </div>

        {/* Left chevron */}
        {multi && (
          <div
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            style={{
              position: "absolute",
              left: 0,
              top: "50%",
              transform: "translateY(-50%)",
              width: 22,
              height: 34,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#3a3e52",
              fontSize: 19,
              lineHeight: 1,
              cursor: "pointer",
              zIndex: 2,
            }}
          >
            ‹
          </div>
        )}

        {/* Right chevron */}
        {multi && (
          <div
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            style={{
              position: "absolute",
              right: 0,
              top: "50%",
              transform: "translateY(-50%)",
              width: 22,
              height: 34,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#3a3e52",
              fontSize: 19,
              lineHeight: 1,
              cursor: "pointer",
              zIndex: 1,
            }}
          >
            ›
          </div>
        )}
      </div>

      {/* Right-side modal */}
      {open && (
        <div
          ref={modalRef}
          style={{
            position: "fixed",
            top: 0,
            right: 0,
            height: "100dvh",
            width: 280,
            background: "#131418",
            borderLeft: "1px solid #1e2028",
            zIndex: 51,
            display: "flex",
            flexDirection: "column",
            fontFamily: "var(--font-mono, monospace)",
            animation: "slideInRight 0.18s ease forwards",
          }}
        >
          <style>{`
            @keyframes slideInRight {
              from { transform: translateX(100%); }
              to   { transform: translateX(0); }
            }
          `}</style>

          {/* Header */}
          <div
            style={{
              padding: "20px 20px 14px",
              borderBottom: "1px solid #1a1c24",
            }}
          >
            <h2
              style={{
                margin: 0,
                color: "#e8eaf0",
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
              }}
            >
              {current.name}
            </h2>
            {(category || rank !== undefined) && (
              <p style={{ margin: "4px 0 0", color: "#353848", fontSize: 10 }}>
                {[
                  category,
                  `${isVip ? "VIP " : ""} Rank ${current.rank ?? rank}`,
                ]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            )}

            {/* Modal index indicator */}
            {multi && (
              <div style={{ display: "flex", gap: 3, marginTop: 10 }}>
                {upgrades.map((_, i) => (
                  <div
                    key={i}
                    onClick={() => setIndex(i)}
                    style={{
                      width: 5,
                      height: 5,
                      background: i === index ? "#7fff6e" : "transparent",
                      border: `1px solid ${i === index ? "#7fff6e" : "#2a2d3d"}`,
                      cursor: "pointer",
                      transition: "background 0.15s, border-color 0.15s",
                    }}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Body */}
          <div
            style={{
              flex: 1,
              padding: "16px 20px",
              display: "flex",
              flexDirection: "column",
              gap: 14,
              overflowY: "auto",
            }}
          >
            {current.description && (
              <p
                style={{
                  margin: 0,
                  color: "#6b7282",
                  fontSize: 11,
                  lineHeight: 1.75,
                }}
              >
                {current.description}
              </p>
            )}

            {current.stats && current.stats.length > 0 && (
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {current.stats.map((s) => (
                  <div
                    key={s.label}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span style={{ color: "#4a4e60", fontSize: 11 }}>
                      {s.label}
                    </span>
                    <span
                      style={{
                        color: "#7fff6e",
                        fontSize: 11,
                        fontWeight: 600,
                        letterSpacing: "0.04em",
                      }}
                    >
                      {s.value}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {current.salvageItems && current.salvageItems.length > 0 && (
              <SalvageList items={current.salvageItems} />
            )}
          </div>

          {/* Footer */}
          <div style={{ padding: "0 20px 20px" }}>
            <button
              onClick={toggleCompleted}
              style={{
                background: isCompleted ? "#0f1f0f" : "#0d0e12",
                border: `1px solid ${isCompleted ? "#2a4a2a" : "#1a1c24"}`,
                color: isCompleted ? "#4a7a45" : "#2a2d3d",
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                padding: "10px 0",
                width: "100%",
                cursor: "pointer",
                outline: "none",
                fontFamily: "var(--font-mono, monospace)",
                transition: "background 0.15s, border-color 0.15s, color 0.15s",
              }}
            >
              {isCompleted ? "✓  Completed" : "Mark Complete"}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
