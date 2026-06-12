export enum Rarity {
  Grey = "Grey",
  Green = "Green",
  Blue = "Blue",
  Purple = "Purple",
  Gold = "Gold",
}

export enum SalvageType {
  Credits = "Credits",
  UnstableBiomass = "Unstable Biomass",
  UnstableGunmetal = "Unstable Gunmetal",
  UnstableGel = "Unstable Gel",
  UnstableDiode = "Unstable Diode",
  UnstableLead = "Unstable Lead",
  ReclaimedBiostripping = "Reclaimed Biostripping",
  TaraxSeed = "Tarax Seed",
  DermchemPack = "Dermachem Pack",
  BiolensSeed = "Biolens Seed",
  SterilizedBiostripping = "Sterilized Biostripping",
  NeuralInsulation = "Neural Insulation",
  PlasmaFilament = "Plasma Filament",
  DeimositeRod = "Deimosite Rod",
  CetiniteRod = "Cetinite Rod",
  AnomalousWire = "Anomalous Wire",
  TachyonFilament = "Tachyon Filament",
  AlteredWire = "Altered Wire",
  PredictiveFramework = "Predictive Framework",
  BallisticTurbine = "Ballistic Turbine",
  DynamicCompound = "Dynamic Compound",
  SurveillanceLens = "Surveillance Lens",
  VolatileCompound = "Volatile Compound",
  ThoughtwaveLens = "Thoughtwave Lens",
  DroneNode = "Drone Node",
  DroneResin = "Drone Resin",
  BiomataNode = "Biomata Node",
  BiomataResin = "Biomata Resin",
  ReflexCoil = "Reflex Coil",
  EnzymeReplicator = "Enzyme Replicator",
  StorageDrive = "Storage Drive",
  FractalCircuit = "Fractal Circuit",
  ParadoxCircuit = "Paradox Circuit",
  AmygdalaDrive = "Amygdala Drive",
  Sparkleaf = "Sparkleaf",
  NeurochemPack = "Neurochem Pack",
  AlienAlloy = "Alien Alloy",
  HazardCapsule = "Hazard Capsule",
  SynapseCube = "Synapse Cube",
}

export interface SalvageItem {
  name: string;
  rarity: Rarity;
  icon: string;
}

export interface SalvageEntry {
  type: SalvageType;
  quantity?: number;
}

export const SALVAGE: Record<SalvageType, SalvageItem> = {
  [SalvageType.Credits]: {
    name: "Credits",
    rarity: Rarity.Grey,
    icon: "https://screenshots.unyx.io/2026/06/11/7g70rnm9kk.png",
  },
  [SalvageType.UnstableBiomass]: {
    name: "Unstable Biomass",
    rarity: Rarity.Grey,
    icon: "https://screenshots.unyx.io/2026/06/11/f1n7boyd3x.png",
  },
  [SalvageType.UnstableGunmetal]: {
    name: "Unstable Gunmetal",
    rarity: Rarity.Grey,
    icon: "https://screenshots.unyx.io/2026/06/11/spkk1yb4op.png",
  },
  [SalvageType.UnstableGel]: {
    name: "Unstable Gel",
    rarity: Rarity.Grey,
    icon: "https://screenshots.unyx.io/2026/06/11/naxu8lwzev.png",
  },
  [SalvageType.UnstableDiode]: {
    name: "Unstable Diode",
    rarity: Rarity.Grey,
    icon: "https://screenshots.unyx.io/2026/06/11/3aw1dpqnk5.png",
  },
  [SalvageType.UnstableLead]: {
    name: "Unstable Lead",
    rarity: Rarity.Grey,
    icon: "https://screenshots.unyx.io/2026/06/11/s9r45qeit4.png",
  },
  [SalvageType.ReclaimedBiostripping]: {
    name: "Reclaimed Biostripping",
    rarity: Rarity.Green,
    icon: "https://screenshots.unyx.io/2026/06/11/ddgtld0ypt.png",
  },
  [SalvageType.TaraxSeed]: {
    name: "Tarax Seed",
    rarity: Rarity.Blue,
    icon: "https://screenshots.unyx.io/2026/06/11/2wwzwc0rl1.png",
  },
  [SalvageType.DermchemPack]: {
    name: "Dermachem Pack",
    rarity: Rarity.Green,
    icon: "https://screenshots.unyx.io/2026/06/11/ewhheigkiw.png",
  },
  [SalvageType.BiolensSeed]: {
    name: "Biolens Seed",
    rarity: Rarity.Purple,
    icon: "https://screenshots.unyx.io/2026/06/11/imw4n1atry.png",
  },
  [SalvageType.SterilizedBiostripping]: {
    name: "Sterilized Biostripping",
    rarity: Rarity.Blue,
    icon: "https://screenshots.unyx.io/2026/06/11/easl9h2d93.png",
  },
  [SalvageType.NeuralInsulation]: {
    name: "Neural Insulation",
    rarity: Rarity.Purple,
    icon: "https://screenshots.unyx.io/2026/06/11/3oy5ytlya3.png",
  },
  [SalvageType.PlasmaFilament]: {
    name: "Plasma Filament",
    rarity: Rarity.Green,
    icon: "https://screenshots.unyx.io/2026/06/11/czi1ps3eh4.png",
  },
  [SalvageType.DeimositeRod]: {
    name: "Deimosite Rod",
    rarity: Rarity.Green,
    icon: "https://screenshots.unyx.io/2026/06/11/k8t8x6uae1.png",
  },
  [SalvageType.CetiniteRod]: {
    name: "Cetinite Rod",
    rarity: Rarity.Blue,
    icon: "https://screenshots.unyx.io/2026/06/11/zkcyerlmq2.png",
  },
  [SalvageType.AnomalousWire]: {
    name: "Anomalous Wire",
    rarity: Rarity.Blue,
    icon: "https://screenshots.unyx.io/2026/06/11/y9h902pr16.png",
  },
  [SalvageType.TachyonFilament]: {
    name: "Tachyon Filament",
    rarity: Rarity.Blue,
    icon: "https://screenshots.unyx.io/2026/06/11/9gex2itlx0.png",
  },
  [SalvageType.AlteredWire]: {
    name: "Altered Wire",
    rarity: Rarity.Green,
    icon: "https://screenshots.unyx.io/2026/06/11/fwy5ir1y0p.png",
  },
  [SalvageType.PredictiveFramework]: {
    name: "Predictive Framework",
    rarity: Rarity.Purple,
    icon: "https://screenshots.unyx.io/2026/06/11/txq27n4z5z.png",
  },
  [SalvageType.BallisticTurbine]: {
    name: "Ballistic Turbine",
    rarity: Rarity.Purple,
    icon: "https://screenshots.unyx.io/2026/06/11/6qzdvlrwjr.png",
  },
  [SalvageType.DynamicCompound]: {
    name: "Dynamic Compound",
    rarity: Rarity.Green,
    icon: "https://screenshots.unyx.io/2026/06/11/v4a4ohome8.png",
  },
  [SalvageType.SurveillanceLens]: {
    name: "Surveillance Lens",
    rarity: Rarity.Green,
    icon: "https://screenshots.unyx.io/2026/06/11/2rfwtwar70.png",
  },
  [SalvageType.VolatileCompound]: {
    name: "Volatile Compound",
    rarity: Rarity.Blue,
    icon: "https://screenshots.unyx.io/2026/06/11/xwpovx8rao.png",
  },
  [SalvageType.ThoughtwaveLens]: {
    name: "Thoughtwave Lens",
    rarity: Rarity.Blue,
    icon: "https://screenshots.unyx.io/2026/06/11/nzx7lt9i3t.png",
  },
  [SalvageType.DroneNode]: {
    name: "Drone Node",
    rarity: Rarity.Green,
    icon: "https://screenshots.unyx.io/2026/06/11/3hgle8906y.png",
  },
  [SalvageType.DroneResin]: {
    name: "Drone Resin",
    rarity: Rarity.Green,
    icon: "https://screenshots.unyx.io/2026/06/11/9stlbym4eh.png",
  },
  [SalvageType.BiomataNode]: {
    name: "Biomata Node",
    rarity: Rarity.Blue,
    icon: "https://screenshots.unyx.io/2026/06/11/ncfppus3he.png",
  },
  [SalvageType.BiomataResin]: {
    name: "Biomata Resin",
    rarity: Rarity.Blue,
    icon: "https://screenshots.unyx.io/2026/06/11/g51henqucm.png",
  },
  [SalvageType.ReflexCoil]: {
    name: "Reflex Coil",
    rarity: Rarity.Purple,
    icon: "https://screenshots.unyx.io/2026/06/11/79g82ldew7.png",
  },
  [SalvageType.EnzymeReplicator]: {
    name: "Enzyme Replicator",
    rarity: Rarity.Purple,
    icon: "https://screenshots.unyx.io/2026/06/11/631shj33b2.png",
  },
  [SalvageType.StorageDrive]: {
    name: "Storage Drive",
    rarity: Rarity.Green,
    icon: "https://screenshots.unyx.io/2026/06/11/azk1iz22v3.png",
  },
  [SalvageType.FractalCircuit]: {
    name: "Fractal Circuit",
    rarity: Rarity.Green,
    icon: "https://screenshots.unyx.io/2026/06/11/m4w6x8kt2h.png",
  },
  [SalvageType.ParadoxCircuit]: {
    name: "Paradox Circuit",
    rarity: Rarity.Blue,
    icon: "https://screenshots.unyx.io/2026/06/11/1rdvbzy1wy.png",
  },
  [SalvageType.AmygdalaDrive]: {
    name: "Amygdala Drive",
    rarity: Rarity.Blue,
    icon: "https://screenshots.unyx.io/2026/06/11/ypmiq4fp4q.png",
  },
  [SalvageType.Sparkleaf]: {
    name: "Sparkleaf",
    rarity: Rarity.Green,
    icon: "https://screenshots.unyx.io/2026/06/11/1zrc751776.png",
  },
  [SalvageType.NeurochemPack]: {
    name: "Neurochem Pack",
    rarity: Rarity.Blue,
    icon: "https://screenshots.unyx.io/2026/06/11/zh8eyseh9o.png",
  },
  [SalvageType.AlienAlloy]: {
    name: "Alien Alloy",
    rarity: Rarity.Gold,
    icon: "",
  },
  [SalvageType.HazardCapsule]: {
    name: "Hazard Capsule",
    rarity: Rarity.Gold,
    icon: "",
  },
  [SalvageType.SynapseCube]: {
    name: "Synapse Cube",
    rarity: Rarity.Gold,
    icon: "",
  },
};
