/**
 * Car Data Model and Sample Data for TorqueView
 */

export interface CarSpecs {
  fuelType: "Gasoline" | "Diesel" | "Hybrid" | "Electric";
  transmission: "Manual" | "Automatic" | "CVT";
  seats: number;
  doors: number;
  luggage: number; // in cubic feet
  mpg: number; // miles per gallon
  acceleration: string; // 0-60 in seconds
  topSpeed: string; // in mph
}

export interface CarListing {
  id: string;
  make: string;
  model: string;
  year: number;
  category: "economy" | "compact" | "sedan" | "suv" | "luxury" | "van";
  color: string;
  licensePlate: string;
  mileage: number;
  images: string[];
  specs: CarSpecs;
  dailyRate: number;
  rating: number; // 0-5
  reviews: number;
  available: boolean;
  features: string[]; // e.g., "Bluetooth", "Backup Camera", "Cruise Control"
}

// Sample car listings with generated images
export const SAMPLE_CARS: CarListing[] = [
  {
    id: "car-001",
    make: "Honda",
    model: "Accord",
    year: 2023,
    category: "sedan",
    color: "Silver",
    licensePlate: "TV-2023-001",
    mileage: 5200,
    images: [
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663378629988/ZEwziKPF6XE7qkuy9LydVn/car-sedan-silver-F4R2DE392cnM226N98mN5W.webp",
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663378629988/ZEwziKPF6XE7qkuy9LydVn/car-sedan-silver-hkynJ2wUGPZDtjCRQVDxke.png",
    ],
    specs: {
      fuelType: "Gasoline",
      transmission: "Automatic",
      seats: 5,
      doors: 4,
      luggage: 16.7,
      mpg: 33,
      acceleration: "7.5s",
      topSpeed: "130 mph",
    },
    dailyRate: 55,
    rating: 4.8,
    reviews: 127,
    available: true,
    features: [
      "Bluetooth Connectivity",
      "Backup Camera",
      "Cruise Control",
      "Apple CarPlay",
      "Android Auto",
      "Heated Seats",
    ],
  },
  {
    id: "car-002",
    make: "Kia",
    model: "Sorento",
    year: 2023,
    category: "suv",
    color: "Black",
    licensePlate: "TV-2023-002",
    mileage: 3800,
    images: [
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663378629988/ZEwziKPF6XE7qkuy9LydVn/car-suv-black-ezAov3XQpkGcUxU2N2PJS3.webp",
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663378629988/ZEwziKPF6XE7qkuy9LydVn/car-suv-black-EffVyKoeWT6iVmcbUP6C58.png",
    ],
    specs: {
      fuelType: "Gasoline",
      transmission: "Automatic",
      seats: 7,
      doors: 4,
      luggage: 36.4,
      mpg: 28,
      acceleration: "8.2s",
      topSpeed: "125 mph",
    },
    dailyRate: 75,
    rating: 4.9,
    reviews: 89,
    available: true,
    features: [
      "All-Wheel Drive",
      "Panoramic Sunroof",
      "Backup Camera",
      "Blind Spot Monitor",
      "Apple CarPlay",
      "Android Auto",
      "Heated Seats",
      "Power Liftgate",
    ],
  },
  {
    id: "car-003",
    make: "Honda",
    model: "Civic",
    year: 2024,
    category: "compact",
    color: "Blue",
    licensePlate: "TV-2023-003",
    mileage: 1200,
    images: [
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663378629988/ZEwziKPF6XE7qkuy9LydVn/car-compact-blue-TuNRvUX6TK6RBzKUS9NPxP.webp",
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663378629988/ZEwziKPF6XE7qkuy9LydVn/car-compact-blue-PBqkCVRHoaWeTZN28hCaZ5.png",
    ],
    specs: {
      fuelType: "Gasoline",
      transmission: "Automatic",
      seats: 5,
      doors: 4,
      luggage: 12.3,
      mpg: 36,
      acceleration: "8.1s",
      topSpeed: "128 mph",
    },
    dailyRate: 45,
    rating: 4.7,
    reviews: 156,
    available: true,
    features: [
      "Bluetooth Connectivity",
      "Backup Camera",
      "Cruise Control",
      "Apple CarPlay",
      "Android Auto",
      "Eco Mode",
    ],
  },
];

/**
 * Get a car by ID
 */
export function getCarById(id: string): CarListing | undefined {
  return SAMPLE_CARS.find((car) => car.id === id);
}

/**
 * Get cars by category
 */
export function getCarsByCategory(
  category: CarListing["category"],
): CarListing[] {
  return SAMPLE_CARS.filter((car) => car.category === category);
}

/**
 * Get available cars
 */
export function getAvailableCars(): CarListing[] {
  return SAMPLE_CARS.filter((car) => car.available);
}

/**
 * Search cars by make and model
 */
export function searchCars(make: string, model?: string): CarListing[] {
  return SAMPLE_CARS.filter((car) => {
    const makeMatch = car.make.toLowerCase().includes(make.toLowerCase());
    if (model) {
      const modelMatch = car.model.toLowerCase().includes(model.toLowerCase());
      return makeMatch && modelMatch;
    }
    return makeMatch;
  });
}
