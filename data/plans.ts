export interface ServerPlans {
  id: string;
  name: string;
  ram: {
    amount: number;
    unit: string;
  };
  cpu: {
    cores: number;
    model: string;
  };
  storage: {
    amount: number;
    unit: string;
    type: string;
  };
  estimatedPlayers: number;
  ports: {
    base: number;
    max: number;
  };
  pricing: {
    originalPrice?: number;
    discountPercentage?: number;
    monthlyPrice: number;
    yearlyBilling?: number;
  };
  isPopular?: boolean;
}

export const serverPlansData: ServerPlans[] = [
  {
    id: "starter",
    name: "STARTER",
    ram: { amount: 2, unit: "GB" },
    cpu: { cores: 1, model: "Xeon E5-2680 v4" },
    storage: { amount: 10, unit: "GB", type: "NVMe" },
    estimatedPlayers: 5,
    ports: { base: 2, max: 4 },
    pricing: {
      originalPrice: 25000,
      discountPercentage: 15,
      monthlyPrice: 21250,
      yearlyBilling: 255000,
    },
  },
  {
    id: "standard",
    name: "STANDARD",
    ram: { amount: 4, unit: "GB" },
    cpu: { cores: 2, model: "Xeon E5-2680 v4" },
    storage: { amount: 20, unit: "GB", type: "NVMe" },
    estimatedPlayers: 15,
    ports: { base: 2, max: 5 },
    pricing: {
      originalPrice: 50000,
      discountPercentage: 15,
      monthlyPrice: 42500,
      yearlyBilling: 510000,
    },
    isPopular: true,
  },
  {
    id: "advance",
    name: "ADVANCE",
    ram: { amount: 6, unit: "GB" },
    cpu: { cores: 2.5, model: "Core Ryzen 7000" },
    storage: { amount: 30, unit: "GB", type: "NVMe" },
    estimatedPlayers: 20,
    ports: { base: 2, max: 5 },
    pricing: {
      originalPrice: 75000,
      discountPercentage: 15,
      monthlyPrice: 63750,
      yearlyBilling: 765000,
    },
  },
];

export interface ServerPlan {
  id: string;
  name: string;
  ram: {
    amount: number;
    unit: string;
  };
  cpu: {
    cores: number;
    model: string;
  };
  storage: {
    amount: number;
    unit: string;
    type: string;
  };
  estimatedPlayers: number;
  ports: {
    base: number;
    max: number;
  };
  pricing: {
    originalPrice?: number;
    discountPercentage?: number;
    monthlyPrice: number;
    yearlyBilling?: number;
  };
  isPopular?: boolean;
}

export const mcServerPlans: ServerPlan[] = [
  {
    id: "starter",
    name: "Starter",
    ram: { amount: 2, unit: "GB" },
    cpu: { cores: 1, model: "Core Ryzen 7000" },
    storage: { amount: 10, unit: "GB", type: "NVMe" },
    estimatedPlayers: 5,
    ports: { base: 2, max: 4 },
    pricing: {
      originalPrice: 25000,
      discountPercentage: 15,
      monthlyPrice: 21250,
      yearlyBilling: 255000,
    },
  },
  {
    id: "basic",
    name: "Basic",
    ram: { amount: 3, unit: "GB" },
    cpu: { cores: 1.5, model: "Core Ryzen 7000" },
    storage: { amount: 15, unit: "GB", type: "NVMe" },
    estimatedPlayers: 10,
    ports: { base: 2, max: 4 },
    pricing: {
      originalPrice: 37000,
      discountPercentage: 15,
      monthlyPrice: 31417,
      yearlyBilling: 377000,
    },
  },
  {
    id: "standard",
    name: "Standard",
    ram: { amount: 4, unit: "GB" },
    cpu: { cores: 2, model: "Core Ryzen 7000" },
    storage: { amount: 20, unit: "GB", type: "NVMe" },
    estimatedPlayers: 15,
    ports: { base: 2, max: 5 },
    pricing: {
      originalPrice: 50000,
      discountPercentage: 15,
      monthlyPrice: 42500,
      yearlyBilling: 510000,
    },
    isPopular: true,
  },
  {
    id: "advance",
    name: "Advance",
    ram: { amount: 6, unit: "GB" },
    cpu: { cores: 2.5, model: "Core Ryzen 7000" },
    storage: { amount: 30, unit: "GB", type: "NVMe" },
    estimatedPlayers: 20,
    ports: { base: 2, max: 5 },
    pricing: {
      originalPrice: 75000,
      discountPercentage: 15,
      monthlyPrice: 63750,
      yearlyBilling: 765000,
    },
  },
  {
    id: "pro",
    name: "Pro",
    ram: { amount: 8, unit: "GB" },
    cpu: { cores: 3, model: "Core Ryzen 7000" },
    storage: { amount: 40, unit: "GB", type: "NVMe" },
    estimatedPlayers: 25,
    ports: { base: 2, max: 5 },
    pricing: {
      originalPrice: 100000,
      discountPercentage: 15,
      monthlyPrice: 85000,
      yearlyBilling: 1020000,
    },
  },
  {
    id: "ultra",
    name: "Ultra",
    ram: { amount: 12, unit: "GB" },
    cpu: { cores: 4, model: "Core Ryzen 7000" },
    storage: { amount: 50, unit: "GB", type: "NVMe" },
    estimatedPlayers: 35,
    ports: { base: 2, max: 6 },
    pricing: {
      originalPrice: 150000,
      discountPercentage: 15,
      monthlyPrice: 127500,
      yearlyBilling: 1530000,
    },
  },
];

export const vpsHostingPlans: ServerPlan[] = [
  {
    id: "vps-starter",
    name: "Cloud VPS S1",
    ram: { amount: 2, unit: "GB" },
    cpu: { cores: 1, model: "vCPU AMD EPYC" },
    storage: { amount: 30, unit: "GB", type: "NVMe" },
    estimatedPlayers: 10,
    ports: { base: 1, max: 5 },
    pricing: {
      originalPrice: 60000,
      discountPercentage: 15,
      monthlyPrice: 51000,
      yearlyBilling: 612000,
    },
  },
  {
    id: "vps-basic",
    name: "Cloud VPS S2",
    ram: { amount: 4, unit: "GB" },
    cpu: { cores: 2, model: "vCPU AMD EPYC" },
    storage: { amount: 60, unit: "GB", type: "NVMe" },
    estimatedPlayers: 25,
    ports: { base: 2, max: 10 },
    pricing: {
      originalPrice: 110000,
      discountPercentage: 15,
      monthlyPrice: 93500,
      yearlyBilling: 1122000,
    },
  },
  {
    id: "vps-standard",
    name: "Cloud VPS M1",
    ram: { amount: 8, unit: "GB" },
    cpu: { cores: 4, model: "vCPU AMD EPYC" },
    storage: { amount: 120, unit: "GB", type: "NVMe" },
    estimatedPlayers: 50,
    ports: { base: 4, max: 20 },
    pricing: {
      originalPrice: 200000,
      discountPercentage: 15,
      monthlyPrice: 170000,
      yearlyBilling: 2040000,
    },
    isPopular: true,
  },
  {
    id: "vps-advance",
    name: "Cloud VPS M2",
    ram: { amount: 16, unit: "GB" },
    cpu: { cores: 6, model: "vCPU AMD EPYC" },
    storage: { amount: 240, unit: "GB", type: "NVMe" },
    estimatedPlayers: 100,
    ports: { base: 6, max: 30 },
    pricing: {
      originalPrice: 380000,
      discountPercentage: 15,
      monthlyPrice: 323000,
      yearlyBilling: 3876000,
    },
  },
  {
    id: "vps-pro",
    name: "Dedicated V1",
    ram: { amount: 32, unit: "GB" },
    cpu: { cores: 8, model: "Core Ryzen 9 7950X" },
    storage: { amount: 480, unit: "GB", type: "NVMe" },
    estimatedPlayers: 200,
    ports: { base: 10, max: 50 },
    pricing: {
      originalPrice: 700000,
      discountPercentage: 15,
      monthlyPrice: 595000,
      yearlyBilling: 7140000,
    },
  },
  {
    id: "vps-ultra",
    name: "Dedicated V2",
    ram: { amount: 64, unit: "GB" },
    cpu: { cores: 16, model: "Core Ryzen 9 7950X" },
    storage: { amount: 1000, unit: "GB", type: "NVMe" },
    estimatedPlayers: 500,
    ports: { base: 20, max: 100 },
    pricing: {
      originalPrice: 1350000,
      discountPercentage: 15,
      monthlyPrice: 1147500,
      yearlyBilling: 13770000,
    },
  },
];
