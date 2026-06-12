import { TabView, type TabDef } from "./components/TabView";
import type { GridCell } from "./components/UpgradeGrid";
import { SalvageType } from "./types/salvage";
import { midaCells } from "./data/midaCells";
import { nucaloricCells } from "./data/nucaloric";
import { arachneCells } from "./data/arachne";
import { sekiguchiCells } from "./data/sekiguchi";

const cyacCells: GridCell[] = [
  // ── Row 1 ──────────────────────────────────────────────────────────────────
  {
    type: "upgrade",
    upgrades: [
      { name: "Expansion", completed: true, rank: 1 },
      {
        name: "Expansion",
        salvageItems: [{ type: SalvageType.Credits, quantity: 1500 }],
        completed: false,
        rank: 6,
      },
      {
        name: "Expansion",
        salvageItems: [{ type: SalvageType.Credits, quantity: 2000 }],
        completed: false,
        rank: 11,
      },
      {
        name: "Expansion",
        salvageItems: [{ type: SalvageType.Credits, quantity: 4000 }],
        completed: false,
        rank: 17,
      },
      {
        name: "Expansion",
        salvageItems: [{ type: SalvageType.Credits, quantity: 7000 }],
        completed: false,
        rank: 26,
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Informant.exe",
        salvageItems: [{ type: SalvageType.Credits, quantity: 750 }],
        completed: false,
        rank: 1,
      },
      {
        name: "Informant.exe",
        salvageItems: [{ type: SalvageType.Credits, quantity: 1500 }],
        completed: false,
        rank: 9,
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Credit Limit",
        salvageItems: [{ type: SalvageType.Credits, quantity: 750 }],
        completed: false,
        rank: 3,
      },
      {
        name: "Credit Limit",
        salvageItems: [{ type: SalvageType.Credits, quantity: 1500 }],
        completed: false,
        rank: 7,
      },
      {
        name: "Credit Limit",
        salvageItems: [{ type: SalvageType.Credits, quantity: 4000 }],
        completed: false,
        rank: 14,
      },
      {
        name: "Credit Limit",
        salvageItems: [{ type: SalvageType.Credits, quantity: 10000 }],
        completed: false,
        rank: 19,
      },
      {
        name: "Credit Limit",
        salvageItems: [{ type: SalvageType.Credits, quantity: 50000 }],
        completed: false,
        rank: 28,
      },
    ],
  },
  { type: "spacer" },
  { type: "spacer" },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Sponsorship",
        salvageItems: [{ type: SalvageType.Credits, quantity: 250 }],
        completed: false,
        rank: 10,
      },
      {
        name: "Sponsorship+",
        salvageItems: [{ type: SalvageType.Credits, quantity: 500 }],
        completed: false,
        rank: 20,
      },
      {
        name: "Sponsorship+",
        salvageItems: [{ type: SalvageType.Credits, quantity: 1000 }],
        completed: false,
        rank: 40,
      },
    ],
  },

  // ── Row 2 ──────────────────────────────────────────────────────────────────
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Carrier Barter",
        salvageItems: [
          { type: SalvageType.Credits, quantity: 750 },
          { type: SalvageType.UnstableBiomass, quantity: 7 },
          { type: SalvageType.UnstableGunmetal, quantity: 3 },
        ],
        completed: false,
        rank: 4,
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Carrier+ Barter",
        salvageItems: [
          { type: SalvageType.UnstableBiomass, quantity: 6 },
          { type: SalvageType.UnstableDiode, quantity: 14 },
        ],
        completed: false,
        rank: 15,
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Max Looter Barter",
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.UnstableGel, quantity: 24 },
          { type: SalvageType.UnstableLead, quantity: 56 },
        ],
        completed: false,
        rank: 30,
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Hoarder's Barter",
        salvageItems: [
          { type: SalvageType.Credits, quantity: 7000 },
          { type: SalvageType.NeuralInsulation, quantity: 15 },
          { type: SalvageType.PredictiveFramework, quantity: 7 },
        ],
        completed: false,
        rank: 15,
      },
    ],
  },
  { type: "spacer" },
  { type: "spacer" },

  // ── Row 3 ──────────────────────────────────────────────────────────────────
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Carrier",
        completed: false,
        rank: 8,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.UnstableGel, quantity: 11 },
          { type: SalvageType.UnstableDiode, quantity: 4 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Carrier+",
        completed: false,
        rank: 22,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.UnstableBiomass, quantity: 9 },
          { type: SalvageType.UnstableDiode, quantity: 21 },
        ],
      },
    ],
  },
  { type: "spacer" },
  { type: "spacer" },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Bountiful.exe",
        completed: false,
        rank: 3,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 6000 },
          { type: SalvageType.NeuralInsulation, quantity: 4 },
          { type: SalvageType.PredictiveFramework, quantity: 1 },
        ],
      },
    ],
  },
  { type: "spacer" },

  // ── Row 4 ──────────────────────────────────────────────────────────────────
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Locksmith",
        salvageItems: [{ type: SalvageType.Credits, quantity: 750 }],
        completed: false,
        rank: 3,
      },
      {
        name: "Keymaker",
        salvageItems: [
          { type: SalvageType.Credits, quantity: 6000 },
          { type: SalvageType.UnstableGel, quantity: 6 },
          { type: SalvageType.UnstableDiode, quantity: 14 },
        ],
        completed: false,
        rank: 12,
      },
      {
        name: "Keymaker+",
        salvageItems: [
          { type: SalvageType.Credits, quantity: 6000 },
          { type: SalvageType.UnstableGel, quantity: 56 },
          { type: SalvageType.UnstableDiode, quantity: 24 },
        ],
        completed: false,
        rank: 30,
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Discounted Templates",
        salvageItems: [
          { type: SalvageType.Credits, quantity: 6000 },
          { type: SalvageType.NeuralInsulation, quantity: 12 },
          { type: SalvageType.PredictiveFramework, quantity: 5 },
        ],
        completed: false,
        rank: 12,
        vip: true,
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Implant Stock",
        salvageItems: [{ type: SalvageType.Credits, quantity: 1500 }],
        completed: false,
        rank: 5,
      },
      {
        name: "Implant Stock+",
        salvageItems: [{ type: SalvageType.Credits, quantity: 7000 }],
        completed: false,
        rank: 26,
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Pinata",
        salvageItems: [
          { type: SalvageType.Credits, quantity: 750 },
          { type: SalvageType.UnstableBiomass, quantity: 10 },
        ],
        completed: false,
        rank: 2,
      },
      {
        name: "Pinata",
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.UnstableGel, quantity: 21 },
          { type: SalvageType.UnstableDiode, quantity: 9 },
        ],
        completed: false,
        rank: 24,
      },
      {
        name: "Pinata",
        salvageItems: [
          { type: SalvageType.Credits, quantity: 6000 },
          { type: SalvageType.NeuralInsulation, quantity: 2 },
          { type: SalvageType.PredictiveFramework, quantity: 6 },
        ],
        completed: false,
        rank: 1,
        vip: true,
      },
      {
        name: "Pinata",
        salvageItems: [
          { type: SalvageType.Credits, quantity: 7000 },
          { type: SalvageType.NeuralInsulation, quantity: 3 },
          { type: SalvageType.PredictiveFramework, quantity: 9 },
        ],
        completed: false,
        rank: 8,
        vip: true,
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Petty Theft",
        salvageItems: [{ type: SalvageType.Credits, quantity: 750 }],
        completed: false,
        rank: 2,
      },
      {
        name: "Petty Theft",
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.UnstableGel, quantity: 21 },
          { type: SalvageType.UnstableDiode, quantity: 9 },
        ],
        completed: false,
        rank: 24,
      },
      {
        name: "Petty Theft",
        salvageItems: [
          { type: SalvageType.Credits, quantity: 6000 },
          { type: SalvageType.NeuralInsulation, quantity: 2 },
          { type: SalvageType.PredictiveFramework, quantity: 6 },
        ],
        completed: false,
        rank: 1,
        vip: true,
      },
      {
        name: "Petty Theft",
        salvageItems: [
          { type: SalvageType.Credits, quantity: 7000 },
          { type: SalvageType.NeuralInsulation, quantity: 3 },
          { type: SalvageType.PredictiveFramework, quantity: 9 },
        ],
        completed: false,
        rank: 8,
        vip: true,
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Lucky Looter",
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.UnstableGel, quantity: 21 },
          { type: SalvageType.UnstableDiode, quantity: 9 },
        ],
        completed: false,
        rank: 24,
      },
      {
        name: "Petty Theft",
        salvageItems: [
          { type: SalvageType.Credits, quantity: 6000 },
          { type: SalvageType.NeuralInsulation, quantity: 2 },
          { type: SalvageType.PredictiveFramework, quantity: 6 },
        ],
        completed: false,
        rank: 1,
        vip: true,
      },
      {
        name: "Petty Theft",
        salvageItems: [
          { type: SalvageType.Credits, quantity: 7000 },
          { type: SalvageType.NeuralInsulation, quantity: 3 },
          { type: SalvageType.PredictiveFramework, quantity: 9 },
        ],
        completed: false,
        rank: 8,
        vip: true,
      },
    ],
  },
  { type: "spacer" },
];

const s2Cells: GridCell[] = Array.from({ length: 24 }, () => ({
  type: "spacer" as const,
}));

const traxusCells: GridCell[] = [
  // ── Row 1 ──────────────────────────────────────────────────────────────────
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Overrun",
        rank: 1,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 750 },
          { type: SalvageType.UnstableGunmetal, quantity: 10 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Retaliator",
        rank: 5,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 1500 },
          { type: SalvageType.UnstableGunmetal, quantity: 17 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "V75 Scar",
        rank: 10,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 1500 },
          { type: SalvageType.PlasmaFilament, quantity: 12 },
          { type: SalvageType.DeimositeRod, quantity: 6 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "KKV-9SD",
        rank: 15,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 2000 },
          { type: SalvageType.PlasmaFilament, quantity: 23 },
          { type: SalvageType.DeimositeRod, quantity: 11 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "BRRT",
        rank: 5,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 6000 },
          { type: SalvageType.BallisticTurbine, quantity: 3 },
          { type: SalvageType.ReflexCoil, quantity: 8 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "M77",
        rank: 10,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 7000 },
          { type: SalvageType.BallisticTurbine, quantity: 7 },
          { type: SalvageType.AlienAlloy, quantity: 1 },
        ],
      },
    ],
  },

  // ── Row 2 ──────────────────────────────────────────────────────────────────
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Prestige Mod",
        rank: 15,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 7000 },
          { type: SalvageType.BallisticTurbine, quantity: 2 },
          { type: SalvageType.AlienAlloy, quantity: 3 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Deluxe Chips",
        rank: 19,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 2000 },
          { type: SalvageType.DeimositeRod, quantity: 13 },
          { type: SalvageType.AnomalousWire, quantity: 5 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Enhanced Chips",
        rank: 3,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 750 },
          { type: SalvageType.UnstableGunmetal, quantity: 13 },
        ],
      },
    ],
  },
  { type: "spacer" },
  { type: "spacer" },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Sponsorship",
        rank: 10,
        salvageItems: [{ type: SalvageType.Credits, quantity: 250 }],
      },
      {
        name: "Sponsorship",
        rank: 20,
        salvageItems: [{ type: SalvageType.Credits, quantity: 500 }],
      },
      {
        name: "Sponsorship",
        rank: 1,
        vip: true,
        salvageItems: [{ type: SalvageType.Credits, quantity: 1000 }],
      },
    ],
  },

  // ── Row 3 ──────────────────────────────────────────────────────────────────
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Superior Mags",
        rank: 1,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 6000 },
          { type: SalvageType.BallisticTurbine, quantity: 3 },
          { type: SalvageType.ReflexCoil, quantity: 6 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Deluxe Mags",
        rank: 16,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 2000 },
          { type: SalvageType.DeimositeRod, quantity: 9 },
          { type: SalvageType.TachyonFilament, quantity: 4 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Enhanced Mags",
        rank: 1,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 750 },
          { type: SalvageType.UnstableGunmetal, quantity: 10 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Enhanced Muzzles",
        rank: 6,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 1500 },
          { type: SalvageType.UnstableGunmetal, quantity: 20 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Deluxe Muzzles",
        rank: 22,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.TachyonFilament, quantity: 8 },
          { type: SalvageType.CetiniteRod, quantity: 3 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Superior Muzzles",
        rank: 6,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 6000 },
          { type: SalvageType.BallisticTurbine, quantity: 4 },
          { type: SalvageType.ReflexCoil, quantity: 9 },
        ],
      },
    ],
  },

  // ── Row 4 ──────────────────────────────────────────────────────────────────
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Superior Optics",
        rank: 9,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 7000 },
          { type: SalvageType.PredictiveFramework, quantity: 13 },
          { type: SalvageType.BallisticTurbine, quantity: 5 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Deluxe Optics",
        rank: 25,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.TachyonFilament, quantity: 10 },
          { type: SalvageType.CetiniteRod, quantity: 3 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Enhanced Optics",
        rank: 9,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 1500 },
          { type: SalvageType.UnstableGunmetal, quantity: 29 },
        ],
      },
    ],
  },

  {
    type: "upgrade",
    upgrades: [
      {
        name: "Enhanced Specialty Mods",
        rank: 12,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 1500 },
          { type: SalvageType.DeimositeRod, quantity: 7 },
          { type: SalvageType.AlteredWire, quantity: 16 },
        ],
      },
    ],
  },

  {
    type: "upgrade",
    upgrades: [
      {
        name: "Deluxe Specialty Mods",
        rank: 30,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.PredictiveFramework, quantity: 1 },
          { type: SalvageType.BallisticTurbine, quantity: 1 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Superior Specialty Mods",
        rank: 12,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 7000 },
          { type: SalvageType.BallisticTurbine, quantity: 2 },
          { type: SalvageType.AlienAlloy, quantity: 2 },
        ],
      },
    ],
  },
];

const tabs: TabDef[] = [
  { label: "CyAC", cells: cyacCells },
  { label: "Nucaloric", cells: nucaloricCells },
  { label: "Traxus", cells: traxusCells },
  { label: "MIDA", cells: midaCells },
  { label: "Arachne", cells: arachneCells },
  { label: "Sekiguchi", cells: sekiguchiCells },
];

export default function Home() {
  return (
    <div
      className="flex min-h-screen items-start"
      style={{ background: "#0a0b0e", padding: "40px 48px 96px" }}
    >
      <TabView tabs={tabs} />
    </div>
  );
}
