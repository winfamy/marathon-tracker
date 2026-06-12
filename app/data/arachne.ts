import type { GridCell } from "../components/UpgradeGrid";
import { SalvageType } from "../types/salvage";

export const arachneCells: GridCell[] = [
  // ── Row 1 ──────────────────────────────────────────────────────────────────
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Twin Tap Exchange",
        rank: 1,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 750 },
          { type: SalvageType.UnstableGel, quantity: 10 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "MIPS Railgun",
        rank: 6,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 1500 },
          { type: SalvageType.UnstableGel, quantity: 20 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Weapons",
        rank: 6,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 1500 },
          { type: SalvageType.UnstableGel, quantity: 20 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Upped Arsenal",
        rank: 12,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 1500 },
          { type: SalvageType.DroneNode, quantity: 20 },
          { type: SalvageType.DroneResin, quantity: 6 },
        ],
      },
      {
        name: "Upped Arsenal",
        rank: 20,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.DroneResin, quantity: 24 },
          { type: SalvageType.BiomataNode, quantity: 6 },
        ],
      },
      {
        name: "Upped Arsenal",
        rank: 30,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.BiomataResin, quantity: 15 },
          { type: SalvageType.EnzymeReplicator, quantity: 1 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Deployables",
        rank: 12,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.DroneNode, quantity: 23 },
          { type: SalvageType.BiomataResin, quantity: 3 },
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

  // ── Row 2 ──────────────────────────────────────────────────────────────────
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Precision Mods",
        rank: 1,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 750 },
          { type: SalvageType.UnstableGel, quantity: 10 },
        ],
      },
      {
        name: "Precision Mods",
        rank: 10,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.DroneNode, quantity: 29 },
          { type: SalvageType.BiomataResin, quantity: 4 },
        ],
      },
      {
        name: "Precision Mods",
        rank: 21,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.BiomataNode, quantity: 6 },
          { type: SalvageType.BiomataResin, quantity: 8 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Railgun Mods",
        rank: 5,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 1500 },
          { type: SalvageType.UnstableGel, quantity: 17 },
        ],
      },
      {
        name: "Railgun Mods",
        rank: 13,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.DroneResin, quantity: 24 },
          { type: SalvageType.BiomataNode, quantity: 6 },
        ],
      },
      {
        name: "Railgun Mods",
        rank: 23,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.BiomataNode, quantity: 10 },
          { type: SalvageType.BiomataResin, quantity: 5 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Bolstered Arms",
        rank: 9,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 1500 },
          { type: SalvageType.UnstableGel, quantity: 29 },
        ],
      },
      {
        name: "Bolstered Arms",
        rank: 25,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 2000 },
          { type: SalvageType.DroneResin, quantity: 14 },
          { type: SalvageType.BiomataNode, quantity: 3 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Prestige Mods",
        rank: 15,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 7000 },
          { type: SalvageType.ReflexCoil, quantity: 2 },
          { type: SalvageType.AlienAlloy, quantity: 3 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Frost Mine",
        rank: 7,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 1500 },
          { type: SalvageType.UnstableGel, quantity: 22 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Got Em",
        rank: 10,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 1500 },
          { type: SalvageType.DroneNode, quantity: 12 },
          { type: SalvageType.DroneResin, quantity: 4 },
        ],
      },
    ],
  },

  // ── Row 3 ──────────────────────────────────────────────────────────────────
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Mod Stock",
        rank: 8,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 1500 },
          { type: SalvageType.UnstableGel, quantity: 26 },
        ],
      },
      {
        name: "Mod Stock",
        rank: 15,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 2000 },
          { type: SalvageType.DroneNode, quantity: 9 },
          { type: SalvageType.DroneResin, quantity: 18 },
        ],
      },
    ],
  },
  { type: "spacer" },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Implant Stock",
        rank: 8,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 1500 },
          { type: SalvageType.UnstableGel, quantity: 26 },
        ],
      },
      {
        name: "Implant Stock",
        rank: 20,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.DroneNode, quantity: 23 },
          { type: SalvageType.BiomataResin, quantity: 3 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Edge//Runner",
        rank: 2,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 750 },
          { type: SalvageType.UnstableGel, quantity: 12 },
        ],
      },
      {
        name: "Edge//Runner",
        rank: 15,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 2000 },
          { type: SalvageType.DroneNode, quantity: 29 },
          { type: SalvageType.DroneResin, quantity: 10 },
        ],
      },
      {
        name: "Edge//Runner",
        rank: 1,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 5000 },
          { type: SalvageType.ReflexCoil, quantity: 2 },
          { type: SalvageType.EnzymeReplicator, quantity: 4 },
        ],
      },
      {
        name: "Edge//Runner",
        rank: 8,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 7000 },
          { type: SalvageType.ReflexCoil, quantity: 9 },
          { type: SalvageType.EnzymeReplicator, quantity: 5 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Parting Gift",
        rank: 3,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 750 },
          { type: SalvageType.UnstableGel, quantity: 13 },
        ],
      },
      {
        name: "Parting Gift",
        rank: 17,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 2000 },
          { type: SalvageType.DroneResin, quantity: 14 },
          { type: SalvageType.BiomataNode, quantity: 3 },
        ],
      },
      {
        name: "Parting Gift",
        rank: 1,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 5000 },
          { type: SalvageType.ReflexCoil, quantity: 4 },
          { type: SalvageType.EnzymeReplicator, quantity: 2 },
        ],
      },
      {
        name: "Parting Gift",
        rank: 8,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 7000 },
          { type: SalvageType.ReflexCoil, quantity: 4 },
          { type: SalvageType.EnzymeReplicator, quantity: 10 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Tox Injectors",
        rank: 4,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 750 },
          { type: SalvageType.UnstableGel, quantity: 15 },
        ],
      },
      {
        name: "Tox Injectors",
        rank: 19,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 2000 },
          { type: SalvageType.DroneResin, quantity: 19 },
          { type: SalvageType.BiomataNode, quantity: 3 },
        ],
      },
      {
        name: "Tox Injectors",
        rank: 1,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 5000 },
          { type: SalvageType.ReflexCoil, quantity: 2 },
          { type: SalvageType.EnzymeReplicator, quantity: 4 },
        ],
      },
      {
        name: "Tox Injectors",
        rank: 8,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 7000 },
          { type: SalvageType.ReflexCoil, quantity: 9 },
          { type: SalvageType.EnzymeReplicator, quantity: 5 },
        ],
      },
    ],
  },

  // ── Row 4 ──────────────────────────────────────────────────────────────────
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Weapon Mods",
        rank: 7,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 1500 },
          { type: SalvageType.DroneNode, quantity: 5 },
          { type: SalvageType.DroneResin, quantity: 11 },
        ],
      },
      {
        name: "Weapon Mods",
        rank: 13,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.DroneNode, quantity: 32 },
          { type: SalvageType.BiomataResin, quantity: 3 },
        ],
      },
      {
        name: "Weapon Mods",
        rank: 26,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.BiomataNode, quantity: 18 },
          { type: SalvageType.ReflexCoil, quantity: 1 },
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
        name: "Fight Club",
        rank: 28,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.BiomataNode, quantity: 6 },
          { type: SalvageType.BiomataResin, quantity: 9 },
        ],
      },
      {
        name: "Fight Club",
        rank: 5,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 6000 },
          { type: SalvageType.ReflexCoil, quantity: 3 },
          { type: SalvageType.EnzymeReplicator, quantity: 7 },
        ],
      },
      {
        name: "Fight Club",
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
        name: "Frenzy",
        rank: 29,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.BiomataNode, quantity: 8 },
          { type: SalvageType.BiomataResin, quantity: 10 },
        ],
      },
      {
        name: "Frenzy",
        rank: 5,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 6000 },
          { type: SalvageType.ReflexCoil, quantity: 7 },
          { type: SalvageType.EnzymeReplicator, quantity: 2 },
        ],
      },
      {
        name: "Frenzy",
        rank: 12,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 7000 },
          { type: SalvageType.ReflexCoil, quantity: 2 },
          { type: SalvageType.AlienAlloy, quantity: 2 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Immune Response",
        rank: 30,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.BiomataNode, quantity: 18 },
        ],
      },
      {
        name: "Immune Response",
        rank: 5,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 5000 },
          { type: SalvageType.ReflexCoil, quantity: 3 },
          { type: SalvageType.EnzymeReplicator, quantity: 7 },
        ],
      },
      {
        name: "Immune Response",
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
];
