import type { GridCell } from "../components/UpgradeGrid";
import { SalvageType } from "../types/salvage";

export const midaCells: GridCell[] = [
  // ── Row 1 ──────────────────────────────────────────────────────────────────
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Hot Potato",
        rank: 1,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 750 },
          { type: SalvageType.UnstableLead, quantity: 10 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Explosives",
        rank: 10,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 1500 },
          { type: SalvageType.DynamicCompound, quantity: 10 },
          { type: SalvageType.SurveillanceLens, quantity: 4 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Lights Out",
        rank: 18,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 2000 },
          { type: SalvageType.DynamicCompound, quantity: 14 },
          { type: SalvageType.ThoughtwaveLens, quantity: 3 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Equipment",
        rank: 13,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 1500 },
          { type: SalvageType.DynamicCompound, quantity: 6 },
          { type: SalvageType.SurveillanceLens, quantity: 17 },
        ],
      },
      {
        name: "Equipment",
        rank: 20,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.DynamicCompound, quantity: 17 },
          { type: SalvageType.ThoughtwaveLens, quantity: 4 },
        ],
      },
    ],
  },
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
        name: "Bullseye",
        rank: 9,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 1500 },
          { type: SalvageType.UnstableLead, quantity: 29 },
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
        rank: 6,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 1500 },
          { type: SalvageType.UnstableLead, quantity: 20 },
        ],
      },
      {
        name: "Implant Stock",
        rank: 20,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.SurveillanceLens, quantity: 23 },
          { type: SalvageType.VolatileCompound, quantity: 3 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Explosive Resistance",
        rank: 2,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 750 },
          { type: SalvageType.UnstableLead, quantity: 12 },
        ],
      },
      {
        name: "Explosive Resistance",
        rank: 15,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 2000 },
          { type: SalvageType.DynamicCompound, quantity: 6 },
          { type: SalvageType.SurveillanceLens, quantity: 22 },
        ],
      },
      {
        name: "Explosive Resistance",
        rank: 1,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 5000 },
          { type: SalvageType.BiolensSeed, quantity: 4 },
          { type: SalvageType.BallisticTurbine, quantity: 2 },
        ],
      },
      {
        name: "Explosive Resistance",
        rank: 8,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 7000 },
          { type: SalvageType.BiolensSeed, quantity: 10 },
          { type: SalvageType.BallisticTurbine, quantity: 4 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Ballistic Resistance",
        rank: 3,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 750 },
          { type: SalvageType.UnstableLead, quantity: 13 },
        ],
      },
      {
        name: "Ballistic Resistance",
        rank: 17,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 2000 },
          { type: SalvageType.DynamicCompound, quantity: 23 },
          { type: SalvageType.SurveillanceLens, quantity: 12 },
        ],
      },
      {
        name: "Ballistic Resistance",
        rank: 1,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 5000 },
          { type: SalvageType.BiolensSeed, quantity: 2 },
          { type: SalvageType.BallisticTurbine, quantity: 4 },
        ],
      },
      {
        name: "Ballistic Resistance",
        rank: 8,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 7000 },
          { type: SalvageType.BiolensSeed, quantity: 5 },
          { type: SalvageType.BallisticTurbine, quantity: 9 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Volt Resistance",
        rank: 4,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 750 },
          { type: SalvageType.UnstableLead, quantity: 15 },
        ],
      },
      {
        name: "Volt Resistance",
        rank: 19,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 2000 },
          { type: SalvageType.DynamicCompound, quantity: 19 },
          { type: SalvageType.ThoughtwaveLens, quantity: 3 },
        ],
      },
      {
        name: "Volt Resistance",
        rank: 1,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 5000 },
          { type: SalvageType.BiolensSeed, quantity: 4 },
          { type: SalvageType.BallisticTurbine, quantity: 2 },
        ],
      },
      {
        name: "Volt Resistance",
        rank: 8,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 7000 },
          { type: SalvageType.BiolensSeed, quantity: 10 },
          { type: SalvageType.BallisticTurbine, quantity: 4 },
        ],
      },
    ],
  },

  // ── Row 3 ──────────────────────────────────────────────────────────────────
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Chemist",
        rank: 22,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.SurveillanceLens, quantity: 29 },
          { type: SalvageType.VolatileCompound, quantity: 4 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Eyes Open",
        rank: 5,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 1500 },
          { type: SalvageType.UnstableLead, quantity: 17 },
        ],
      },
    ],
  },
  { type: "spacer" },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Divebomb",
        rank: 28,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.SurveillanceLens, quantity: 12 },
          { type: SalvageType.VolatileCompound, quantity: 5 },
        ],
      },
      {
        name: "Divebomb",
        rank: 5,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 6000 },
          { type: SalvageType.BiolensSeed, quantity: 7 },
          { type: SalvageType.BallisticTurbine, quantity: 3 },
        ],
      },
      {
        name: "Divebomb",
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
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Impact Ping",
        rank: 29,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.VolatileCompound, quantity: 10 },
          { type: SalvageType.ThoughtwaveLens, quantity: 8 },
        ],
      },
      {
        name: "Impact Ping",
        rank: 5,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 6000 },
          { type: SalvageType.BiolensSeed, quantity: 2 },
          { type: SalvageType.BallisticTurbine, quantity: 7 },
        ],
      },
      {
        name: "Impact Ping",
        rank: 12,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 7000 },
          { type: SalvageType.BiolensSeed, quantity: 2 },
          { type: SalvageType.HazardCapsule, quantity: 2 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Covert Recovery",
        rank: 30,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.VolatileCompound, quantity: 15 },
          { type: SalvageType.BiolensSeed, quantity: 1 },
        ],
      },
      {
        name: "Covert Recovery",
        rank: 5,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 6000 },
          { type: SalvageType.BiolensSeed, quantity: 7 },
          { type: SalvageType.BallisticTurbine, quantity: 3 },
        ],
      },
      {
        name: "Covert Recovery",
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

  // ── Row 4 ──────────────────────────────────────────────────────────────────
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Equipment Stock",
        rank: 25,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.VolatileCompound, quantity: 6 },
          { type: SalvageType.ThoughtwaveLens, quantity: 5 },
        ],
      },
      {
        name: "Equipment Stock",
        rank: 15,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 7000 },
          { type: SalvageType.BiolensSeed, quantity: 8 },
          { type: SalvageType.HazardCapsule, quantity: 1 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Dome Up",
        rank: 15,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 7000 },
          { type: SalvageType.BiolensSeed, quantity: 3 },
          { type: SalvageType.HazardCapsule, quantity: 3 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Spare Rounds",
        rank: 1,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 750 },
          { type: SalvageType.UnstableLead, quantity: 10 },
        ],
      },
      {
        name: "Spare Rounds",
        rank: 15,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 2000 },
          { type: SalvageType.DynamicCompound, quantity: 8 },
          { type: SalvageType.SurveillanceLens, quantity: 22 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Sensor Case",
        rank: 8,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 1500 },
          { type: SalvageType.UnstableLead, quantity: 26 },
        ],
      },
      {
        name: "Sensor Case",
        rank: 30,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 3500 },
          { type: SalvageType.ThoughtwaveLens, quantity: 18 },
          { type: SalvageType.BallisticTurbine, quantity: 1 },
        ],
      },
      {
        name: "Sensor Case",
        rank: 3,
        vip: true,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 5000 },
          { type: SalvageType.BiolensSeed, quantity: 2 },
          { type: SalvageType.BallisticTurbine, quantity: 5 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Cardio Barter",
        rank: 7,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 1500 },
          { type: SalvageType.UnstableLead, quantity: 22 },
        ],
      },
    ],
  },
  {
    type: "upgrade",
    upgrades: [
      {
        name: "Cardio Kick",
        rank: 11,
        salvageItems: [
          { type: SalvageType.Credits, quantity: 1500 },
          { type: SalvageType.DynamicCompound, quantity: 11 },
          { type: SalvageType.SurveillanceLens, quantity: 5 },
        ],
      },
    ],
  },
];
