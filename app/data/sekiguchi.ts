import type { GridCell } from "../components/UpgradeGrid";
import { SalvageType } from "../types/salvage";

export const sekiguchiCells: GridCell[] = [
  // ── Row 1 ──────────────────────────────────────────────────────────────────
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Energy Amp Barter",
        rank: 7,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 1500 },
          { type: SalvageType.UnstableDiode, quantity: 22 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Energy Amp",
        rank: 17,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 2000 },
          { type: SalvageType.StorageDrive, quantity: 23 },
          { type: SalvageType.FractalCircuit, quantity: 12 },
        ],
      },
    ],
  },
  { type: "spacer" },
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
  // ── Row 2 ──────────────────────────────────────────────────────────────────
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Momentum",
        rank: 5,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 1500 },
          { type: SalvageType.UnstableDiode, quantity: 17 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Overwatch",
        rank: 5,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 1500 },
          { type: SalvageType.UnstableDiode, quantity: 17 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Role Player",
        rank: 5,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 1500 },
          { type: SalvageType.UnstableDiode, quantity: 17 },
        ],
      },
    ],
  },

  { type: "spacer" },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Cradle Efficiency",
        rank: 10,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 1500 },
          { type: SalvageType.StorageDrive, quantity: 4 },
          { type: SalvageType.FractalCircuit, quantity: 19 },
        ],
      },
      {
        name: "Cradle Efficiency",
        rank: 20,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.StorageDrive, quantity: 17 },
          { type: SalvageType.ParadoxCircuit, quantity: 4 },
        ],
      },
      {
        name: "Cradle Efficiency",
        rank: 30,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.ParadoxCircuit, quantity: 18 },
          { type: SalvageType.PredictiveFramework, quantity: 1 },
        ],
      },
      {
        name: "Cradle Efficiency",
        rank: 10,
        vip: true,
        salvageItems: [{ type: SalvageType.Credits, quantity: 7000 }],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Prestige Cores",
        rank: 15,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 7000 },
          { type: SalvageType.PredictiveFramework, quantity: 2 },
          { type: SalvageType.AlienAlloy, quantity: 3 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Momentum+",
        rank: 15,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 2000 },
          { type: SalvageType.StorageDrive, quantity: 16 },
          { type: SalvageType.FractalCircuit, quantity: 9 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Overwatch+",
        rank: 15,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 2000 },
          { type: SalvageType.StorageDrive, quantity: 18 },
          { type: SalvageType.FractalCircuit, quantity: 9 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Role Player+",
        rank: 15,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 2000 },
          { type: SalvageType.StorageDrive, quantity: 18 },
          { type: SalvageType.FractalCircuit, quantity: 9 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Energy Reservoir",
        rank: 3,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 750 },
          { type: SalvageType.UnstableDiode, quantity: 16 },
        ],
      },
      {
        name: "Energy Reservoir",
        rank: 13,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 1500 },
          { type: SalvageType.StorageDrive, quantity: 6 },
          { type: SalvageType.FractalCircuit, quantity: 4 },
        ],
      },
      {
        name: "Energy Reservoir",
        rank: 2,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 6000 },
          { type: SalvageType.NeuralInsulation, quantity: 3 },
          { type: SalvageType.PredictiveFramework, quantity: 2 },
        ],
      },
    ],
  },

  // ── Row 3 ──────────────────────────────────────────────────────────────────
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Herd Immunity",
        rank: 6,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 1500 },
          { type: SalvageType.UnstableDiode, quantity: 8 },
        ],
      },
      {
        name: "Herd Immunity",
        rank: 16,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 2000 },
          { type: SalvageType.StorageDrive, quantity: 9 },
          { type: SalvageType.FractalCircuit, quantity: 7 },
        ],
      },
      {
        name: "Herd Immunity",
        rank: 2,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 6000 },
          { type: SalvageType.NeuralInsulation, quantity: 2 },
          { type: SalvageType.PredictiveFramework, quantity: 5 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Balancing Act",
        rank: 9,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 1500 },
          { type: SalvageType.UnstableDiode, quantity: 15 },
        ],
      },
      {
        name: "Balancing Act",
        rank: 19,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 2000 },
          { type: SalvageType.StorageDrive, quantity: 19 },
          { type: SalvageType.ParadoxCircuit, quantity: 12 },
        ],
      },
      {
        name: "Balancing Act",
        rank: 2,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 6000 },
          { type: SalvageType.NeuralInsulation, quantity: 3 },
          { type: SalvageType.PredictiveFramework, quantity: 3 },
        ],
      },
    ],
  },

  // ── Row 4 ──────────────────────────────────────────────────────────────────
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Momentum++",
        rank: 5,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 6000 },
          { type: SalvageType.NeuralInsulation, quantity: 2 },
          { type: SalvageType.PredictiveFramework, quantity: 7 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Overwatch++",
        rank: 5,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 6000 },
          { type: SalvageType.NeuralInsulation, quantity: 7 },
          { type: SalvageType.PredictiveFramework, quantity: 3 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Role Player++",
        rank: 5,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 6000 },
          { type: SalvageType.NeuralInsulation, quantity: 2 },
          { type: SalvageType.PredictiveFramework, quantity: 7 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Checkmate",
        rank: 23,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.StorageDrive, quantity: 24 },
          { type: SalvageType.ParadoxCircuit, quantity: 7 },
        ],
      },
      {
        name: "Checkmate",
        rank: 7,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 7000 },
          { type: SalvageType.NeuralInsulation, quantity: 8 },
          { type: SalvageType.PredictiveFramework, quantity: 4 },
        ],
      },
      {
        name: "Checkmate",
        rank: 12,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 7000 },
          { type: SalvageType.PredictiveFramework, quantity: 2 },
          { type: SalvageType.AlienAlloy, quantity: 3 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Freeloader",
        rank: 26,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.AmygdalaDrive, quantity: 5 },
          { type: SalvageType.ParadoxCircuit, quantity: 7 },
        ],
      },
      {
        name: "Freeloader",
        rank: 8,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 7000 },
          { type: SalvageType.NeuralInsulation, quantity: 3 },
          { type: SalvageType.PredictiveFramework, quantity: 4 },
        ],
      },
      {
        name: "Freeloader",
        rank: 13,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 7000 },
          { type: SalvageType.NeuralInsulation, quantity: 6 },
          { type: SalvageType.HazardCapsule, quantity: 2 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "The First Law",
        rank: 29,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.AmygdalaDrive, quantity: 15 },
          { type: SalvageType.NeuralInsulation, quantity: 1 },
        ],
      },
      {
        name: "The First Law",
        rank: 9,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 7000 },
          { type: SalvageType.NeuralInsulation, quantity: 4 },
          { type: SalvageType.PredictiveFramework, quantity: 11 },
        ],
      },
      {
        name: "The First Law",
        rank: 14,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 7000 },
          { type: SalvageType.PredictiveFramework, quantity: 8 },
          { type: SalvageType.AlienAlloy, quantity: 3 },
        ],
      },
    ],
  },
];
