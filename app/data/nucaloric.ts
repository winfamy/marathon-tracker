import type { GridCell } from "../components/UpgradeGrid";
import { SalvageType } from "../types/salvage";

export const nucaloricCells: GridCell[] = [
  // ── Row 1 ──────────────────────────────────────────────────────────────────
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Safeguard",
        rank: 1,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 750 },
          { type: SalvageType.UnstableBiomass, quantity: 10 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Advanced Shields",
        rank: 6,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 1500 },
          { type: SalvageType.Sparkleaf, quantity: 12 },
          { type: SalvageType.ReclaimedBiostripping, quantity: 4 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Shield Stock",
        rank: 14,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 2000 },
          { type: SalvageType.ReclaimedBiostripping, quantity: 19 },
          { type: SalvageType.TaraxSeed, quantity: 3 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Panacea Kit",
        rank: 22,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.TaraxSeed, quantity: 9 },
          { type: SalvageType.SterilizedBiostripping, quantity: 4 },
        ],
      },
    ],
  },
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
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Bulwark",
        rank: 15,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 7000 },
          { type: SalvageType.EnzymeReplicator, quantity: 3 },
          { type: SalvageType.HazardCapsule, quantity: 3 },
        ],
      },
    ],
  },

  // ── Row 2 ──────────────────────────────────────────────────────────────────
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Restore",
        rank: 1,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 750 },
          { type: SalvageType.UnstableBiomass, quantity: 10 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Advanced Patch",
        rank: 6,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 1500 },
          { type: SalvageType.Sparkleaf, quantity: 5 },
          { type: SalvageType.ReclaimedBiostripping, quantity: 11 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Patch Stock",
        rank: 14,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.DermchemPack, quantity: 17 },
          { type: SalvageType.TaraxSeed, quantity: 4 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Self-Revive",
        rank: 28,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.SterilizedBiostripping, quantity: 15 },
          { type: SalvageType.BiolensSeed, quantity: 1 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Mercy Kit",
        rank: 5,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 1500 },
          { type: SalvageType.UnstableBiomass, quantity: 17 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Shielded Barter",
        rank: 5,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 1500 },
          { type: SalvageType.Sparkleaf, quantity: 4 },
          { type: SalvageType.ReclaimedBiostripping, quantity: 10 },
        ],
      },
      {
        name: "Armored Barter",
        rank: 20,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.TaraxSeed, quantity: 12 },
          { type: SalvageType.SterilizedBiostripping, quantity: 5 },
        ],
      },
    ],
  },

  // ── Row 3 ──────────────────────────────────────────────────────────────────
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Implant Stock",
        rank: 7,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 1500 },
          { type: SalvageType.UnstableBiomass, quantity: 22 },
        ],
      },
      {
        name: "Implant Stock",
        rank: 15,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 2000 },
          { type: SalvageType.Sparkleaf, quantity: 9 },
          { type: SalvageType.ReclaimedBiostripping, quantity: 18 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Second Wind",
        rank: 2,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 750 },
          { type: SalvageType.UnstableBiomass, quantity: 12 },
        ],
      },
      {
        name: "Second Wind",
        rank: 15,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 2000 },
          { type: SalvageType.Sparkleaf, quantity: 29 },
          { type: SalvageType.ReclaimedBiostripping, quantity: 10 },
        ],
      },
      {
        name: "Second Wind",
        rank: 1,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 5000 },
          { type: SalvageType.BiolensSeed, quantity: 4 },
          { type: SalvageType.NeuralInsulation, quantity: 2 },
        ],
      },
      {
        name: "Second Wind",
        rank: 8,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 7000 },
          { type: SalvageType.BiolensSeed, quantity: 9 },
          { type: SalvageType.EnzymeReplicator, quantity: 5 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Back in Action",
        rank: 3,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 750 },
          { type: SalvageType.UnstableBiomass, quantity: 13 },
        ],
      },
      {
        name: "Back in Action",
        rank: 17,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 2000 },
          { type: SalvageType.ReclaimedBiostripping, quantity: 14 },
          { type: SalvageType.TaraxSeed, quantity: 3 },
        ],
      },
      {
        name: "Back in Action",
        rank: 1,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 5000 },
          { type: SalvageType.BiolensSeed, quantity: 2 },
          { type: SalvageType.NeuralInsulation, quantity: 4 },
        ],
      },
      {
        name: "Back in Action",
        rank: 8,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 7000 },
          { type: SalvageType.BiolensSeed, quantity: 10 },
          { type: SalvageType.EnzymeReplicator, quantity: 4 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Neural Stabilizer",
        rank: 4,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 750 },
          { type: SalvageType.UnstableBiomass, quantity: 15 },
        ],
      },
      {
        name: "Neural Stabilizer",
        rank: 19,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.TaraxSeed, quantity: 10 },
          { type: SalvageType.SterilizedBiostripping, quantity: 5 },
        ],
      },
      {
        name: "Neural Stabilizer",
        rank: 1,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 5000 },
          { type: SalvageType.BiolensSeed, quantity: 4 },
          { type: SalvageType.NeuralInsulation, quantity: 2 },
        ],
      },
      {
        name: "Neural Stabilizer",
        rank: 8,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 7000 },
          { type: SalvageType.BiolensSeed, quantity: 9 },
          { type: SalvageType.EnzymeReplicator, quantity: 5 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Advanced MCH",
        rank: 3,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 750 },
          { type: SalvageType.UnstableBiomass, quantity: 13 },
        ],
      },
      {
        name: "Advanced OS",
        rank: 4,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 750 },
          { type: SalvageType.UnstableBiomass, quantity: 15 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Shielded",
        rank: 8,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 1500 },
          { type: SalvageType.Sparkleaf, quantity: 17 },
          { type: SalvageType.ReclaimedBiostripping, quantity: 6 },
        ],
      },
      {
        name: "Armored",
        rank: 25,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.SterilizedBiostripping, quantity: 15 },
          { type: SalvageType.BiolensSeed, quantity: 1 },
        ],
      },
    ],
  },
  // ── Row 4 ──────────────────────────────────────────────────────────────────
  { type: "spacer" },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Evasive Maneuvers",
        rank: 28,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.SterilizedBiostripping, quantity: 6 },
          { type: SalvageType.NeurochemPack, quantity: 9 },
        ],
      },
      {
        name: "Evasive Maneuvers",
        rank: 5,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 6000 },
          { type: SalvageType.BiolensSeed, quantity: 7 },
          { type: SalvageType.NeuralInsulation, quantity: 3 },
        ],
      },
      {
        name: "Evasive Maneuvers",
        rank: 12,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 7000 },
          { type: SalvageType.EnzymeReplicator, quantity: 2 },
          { type: SalvageType.HazardCapsule, quantity: 2 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Escape Artist",
        rank: 29,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.SterilizedBiostripping, quantity: 8 },
          { type: SalvageType.NeurochemPack, quantity: 10 },
        ],
      },
      {
        name: "Escape Artist",
        rank: 5,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 6000 },
          { type: SalvageType.BiolensSeed, quantity: 2 },
          { type: SalvageType.NeuralInsulation, quantity: 7 },
        ],
      },
      {
        name: "Escape Artist",
        rank: 12,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 7000 },
          { type: SalvageType.EnzymeReplicator, quantity: 2 },
          { type: SalvageType.AlienAlloy, quantity: 2 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Counterintel",
        rank: 30,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.NeurochemPack, quantity: 18 },
          { type: SalvageType.NeuralInsulation, quantity: 1 },
        ],
      },
      {
        name: "Counterintel",
        rank: 5,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 6000 },
          { type: SalvageType.BiolensSeed, quantity: 7 },
          { type: SalvageType.NeuralInsulation, quantity: 3 },
        ],
      },
      {
        name: "Counterintel",
        rank: 12,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 7000 },
          { type: SalvageType.NeuralInsulation, quantity: 2 },
          { type: SalvageType.EnzymeReplicator, quantity: 2 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Anti-Virus Packs",
        rank: 10,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 1500 },
          { type: SalvageType.Sparkleaf, quantity: 12 },
          { type: SalvageType.ReclaimedBiostripping, quantity: 4 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Signal Jammer",
        rank: 12,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 1500 },
          { type: SalvageType.Sparkleaf, quantity: 7 },
          { type: SalvageType.ReclaimedBiostripping, quantity: 12 },
        ],
      },
    ],
  },
];
