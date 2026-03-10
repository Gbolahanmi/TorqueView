/**
 * Pricing Service for TorqueView
 * Handles dynamic pricing based on vehicle type, duration, and seasonal rates
 */

export enum VehicleCategory {
  ECONOMY = "economy",
  COMPACT = "compact",
  SEDAN = "sedan",
  SUV = "suv",
  LUXURY = "luxury",
  VAN = "van",
}

export interface PricingTier {
  category: VehicleCategory;
  dailyRate: number;
  weeklyRate: number;
  monthlyRate: number;
  description: string;
}

export interface SeasonalMultiplier {
  name: string;
  startMonth: number;
  endMonth: number;
  multiplier: number;
}

export interface PricingCalculation {
  basePrice: number;
  seasonalAdjustment: number;
  finalPrice: number;
  pricePerDay: number;
  duration: number;
  seasonName: string;
}

// Base pricing tiers for different vehicle categories
export const PRICING_TIERS: Record<VehicleCategory, PricingTier> = {
  [VehicleCategory.ECONOMY]: {
    category: VehicleCategory.ECONOMY,
    dailyRate: 35,
    weeklyRate: 180,
    monthlyRate: 600,
    description: "Economy cars - Perfect for budget-conscious travelers",
  },
  [VehicleCategory.COMPACT]: {
    category: VehicleCategory.COMPACT,
    dailyRate: 45,
    weeklyRate: 240,
    monthlyRate: 800,
    description: "Compact cars - Great fuel efficiency and easy parking",
  },
  [VehicleCategory.SEDAN]: {
    category: VehicleCategory.SEDAN,
    dailyRate: 55,
    weeklyRate: 300,
    monthlyRate: 1000,
    description: "Sedans - Comfortable and reliable for long trips",
  },
  [VehicleCategory.SUV]: {
    category: VehicleCategory.SUV,
    dailyRate: 75,
    weeklyRate: 420,
    monthlyRate: 1400,
    description: "SUVs - Spacious and perfect for families",
  },
  [VehicleCategory.LUXURY]: {
    category: VehicleCategory.LUXURY,
    dailyRate: 120,
    weeklyRate: 700,
    monthlyRate: 2400,
    description: "Luxury vehicles - Premium comfort and performance",
  },
  [VehicleCategory.VAN]: {
    category: VehicleCategory.VAN,
    dailyRate: 85,
    weeklyRate: 480,
    monthlyRate: 1600,
    description: "Vans - Ideal for group travel and cargo",
  },
};

// Seasonal pricing multipliers
export const SEASONAL_MULTIPLIERS: SeasonalMultiplier[] = [
  {
    name: "Peak Season",
    startMonth: 6, // June
    endMonth: 8, // August
    multiplier: 1.4,
  },
  {
    name: "Holiday Season",
    startMonth: 11, // November
    endMonth: 12, // December
    multiplier: 1.3,
  },
  {
    name: "Spring Break",
    startMonth: 3, // March
    endMonth: 4, // April
    multiplier: 1.2,
  },
  {
    name: "Off Season",
    startMonth: 1, // January
    endMonth: 2, // February
    multiplier: 0.9,
  },
];

/**
 * Get the vehicle category based on vehicle type name
 */
export function getVehicleCategory(vehicleType: string): VehicleCategory {
  const type = vehicleType.toLowerCase();

  if (type.includes("suv") || type.includes("sport utility")) {
    return VehicleCategory.SUV;
  } else if (type.includes("van") || type.includes("minivan")) {
    return VehicleCategory.VAN;
  } else if (type.includes("sedan")) {
    return VehicleCategory.SEDAN;
  } else if (type.includes("compact") || type.includes("hatchback")) {
    return VehicleCategory.COMPACT;
  } else if (type.includes("luxury") || type.includes("premium")) {
    return VehicleCategory.LUXURY;
  }

  return VehicleCategory.ECONOMY;
}

/**
 * Get the seasonal multiplier for a given date
 */
export function getSeasonalMultiplier(
  date: Date = new Date(),
): SeasonalMultiplier {
  const month = date.getMonth() + 1; // getMonth() returns 0-11

  const season = SEASONAL_MULTIPLIERS.find(
    (s) => month >= s.startMonth && month <= s.endMonth,
  );

  return (
    season || {
      name: "Regular Season",
      startMonth: 0,
      endMonth: 12,
      multiplier: 1.0,
    }
  );
}

/**
 * Calculate the best rate based on rental duration
 */
export function getBestRate(
  dailyRate: number,
  weeklyRate: number,
  monthlyRate: number,
  days: number,
): { rate: number; type: "daily" | "weekly" | "monthly"; savings: number } {
  const dailyTotal = dailyRate * days;
  const weeks = Math.floor(days / 7);
  const remainingDays = days % 7;
  const weeklyTotal = weeks * weeklyRate + remainingDays * dailyRate;
  const monthlyTotal = monthlyRate + (days > 30 ? (days - 30) * dailyRate : 0);

  const rates = [
    { rate: dailyTotal, type: "daily" as const, total: dailyTotal },
    { rate: weeklyTotal, type: "weekly" as const, total: weeklyTotal },
    { rate: monthlyTotal, type: "monthly" as const, total: monthlyTotal },
  ];

  const best = rates.reduce((prev, current) =>
    current.total < prev.total ? current : prev,
  );

  const savings = dailyTotal - best.rate;

  return {
    rate: best.rate,
    type: best.type,
    savings,
  };
}

/**
 * Calculate the total price for a rental
 */
export function calculateRentalPrice(
  category: VehicleCategory,
  startDate: Date,
  endDate: Date,
): PricingCalculation {
  const tier = PRICING_TIERS[category];
  const days = Math.ceil(
    (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24),
  );

  const bestRate = getBestRate(
    tier.dailyRate,
    tier.weeklyRate,
    tier.monthlyRate,
    days,
  );
  const season = getSeasonalMultiplier(startDate);

  const basePrice = bestRate.rate;
  const seasonalAdjustment = basePrice * (season.multiplier - 1);
  const finalPrice = basePrice + seasonalAdjustment;
  const pricePerDay = finalPrice / days;

  return {
    basePrice,
    seasonalAdjustment,
    finalPrice: Math.round(finalPrice * 100) / 100,
    pricePerDay: Math.round(pricePerDay * 100) / 100,
    duration: days,
    seasonName: season.name,
  };
}

/**
 * Format price as USD currency
 */
export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
}

/**
 * Get all available vehicle categories with their pricing
 */
export function getAllCategories(): PricingTier[] {
  return Object.values(PRICING_TIERS);
}

/**
 * Calculate discount for long-term rentals
 */
export function calculateLongTermDiscount(days: number): number {
  if (days >= 30) return 0.15; // 15% discount for monthly
  if (days >= 14) return 0.1; // 10% discount for 2 weeks
  if (days >= 7) return 0.05; // 5% discount for weekly
  return 0;
}

/**
 * Apply insurance and additional fees
 */
export interface RentalAddOns {
  insuranceDaily?: number;
  gpsDaily?: number;
  childSeatDaily?: number;
  additionalDriver?: number;
}

export function calculateTotalWithAddOns(
  basePrice: number,
  days: number,
  addOns: RentalAddOns,
): { breakdown: Record<string, number>; total: number } {
  const breakdown: Record<string, number> = {
    "Base Rental": basePrice,
  };

  if (addOns.insuranceDaily) {
    breakdown["Insurance"] = addOns.insuranceDaily * days;
  }
  if (addOns.gpsDaily) {
    breakdown["GPS Navigation"] = addOns.gpsDaily * days;
  }
  if (addOns.childSeatDaily) {
    breakdown["Child Seat"] = addOns.childSeatDaily * days;
  }
  if (addOns.additionalDriver) {
    breakdown["Additional Driver"] = addOns.additionalDriver;
  }

  const total = Object.values(breakdown).reduce((sum, price) => sum + price, 0);

  return { breakdown, total };
}
