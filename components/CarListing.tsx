"use client";

import { useState, useMemo } from "react";
import { SAMPLE_CARS, CarListing } from "@/lib/car-data";
import CarGrid from "@/components/CarGrid";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Filter } from "lucide-react";

export default function CarsListing() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [priceRange, setPriceRange] = useState<number>(150); // Simplified to single range for standard input
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [fuelType, setFuelType] = useState<string>("all");
  const [transmission, setTransmission] = useState<string>("all");
  const [showFilters, setShowFilters] = useState(false);

  // Get unique values for filters
  const categories = [
    "all",
    ...new Set(SAMPLE_CARS.map((car) => car.category)),
  ];
  const fuelTypes = [
    "all",
    ...new Set(SAMPLE_CARS.map((car) => car.specs.fuelType)),
  ];
  const transmissions = [
    "all",
    ...new Set(SAMPLE_CARS.map((car) => car.specs.transmission)),
  ];
  const allFeatures = [...new Set(SAMPLE_CARS.flatMap((car) => car.features))];

  // Filter cars
  const filteredCars = useMemo(() => {
    return SAMPLE_CARS.filter((car) => {
      if (selectedCategory !== "all" && car.category !== selectedCategory)
        return false;
      if (car.dailyRate > priceRange) return false;
      if (fuelType !== "all" && car.specs.fuelType !== fuelType) return false;
      if (transmission !== "all" && car.specs.transmission !== transmission)
        return false;
      if (selectedFeatures.length > 0) {
        return selectedFeatures.every((feature) =>
          car.features.includes(feature),
        );
      }
      return true;
    });
  }, [selectedCategory, priceRange, selectedFeatures, fuelType, transmission]);

  const handleFeatureToggle = (feature: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(feature)
        ? prev.filter((f) => f !== feature)
        : [...prev, feature],
    );
  };

  const handleBooking = (carId: string) => {
    console.log(`Booking car: ${carId}`);
  };

  const handleResetFilters = () => {
    setSelectedCategory("all");
    setPriceRange(150);
    setSelectedFeatures([]);
    setFuelType("all");
    setTransmission("all");
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
            Available Cars
          </h1>
          <p className="text-slate-600">
            Browse our fleet of {SAMPLE_CARS.length} vehicles and find your
            perfect rental
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-4 space-y-4">
              {/* Mobile Filter Toggle Button */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center justify-center w-full lg:hidden bg-white border border-slate-200 py-2.5 px-4 rounded-lg font-medium text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <Filter className="w-4 h-4 mr-2" />
                {showFilters ? "Hide" : "Show"} Filters
              </button>

              {/* Filters Card */}
              <div
                className={`${showFilters ? "block" : "hidden"} lg:block bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden`}
              >
                <div className="px-5 py-4 border-b border-slate-100">
                  <h2 className="text-lg font-bold text-slate-900">Filters</h2>
                </div>

                <div className="p-5 space-y-6">
                  {/* Category Filter */}
                  <div>
                    <label className="text-sm font-bold text-slate-700 mb-3 block">
                      Vehicle Type
                    </label>
                    <Select
                      value={selectedCategory}
                      onValueChange={setSelectedCategory}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category} value={category}>
                            {category.charAt(0).toUpperCase() +
                              category.slice(1)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Price Range Filter */}
                  <div>
                    <label className="text-sm font-bold text-slate-700 mb-3 block">
                      Max Daily Rate:{" "}
                      <span className="text-blue-600 font-mono">
                        ${priceRange}
                      </span>
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="150"
                      step="5"
                      value={priceRange}
                      onChange={(e) => setPriceRange(parseInt(e.target.value))}
                      className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    />
                  </div>

                  {/* Fuel Type Filter */}
                  <div>
                    <label className="text-sm font-bold text-slate-700 mb-3 block">
                      Fuel Type
                    </label>
                    <Select value={fuelType} onValueChange={setFuelType}>
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {fuelTypes.map((type) => (
                          <SelectItem key={type} value={type}>
                            {type.charAt(0).toUpperCase() + type.slice(1)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Transmission Filter */}
                  <div>
                    <label className="text-sm font-bold text-slate-700 mb-3 block">
                      Transmission
                    </label>
                    <Select
                      value={transmission}
                      onValueChange={setTransmission}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {transmissions.map((trans) => (
                          <SelectItem key={trans} value={trans}>
                            {trans.charAt(0).toUpperCase() + trans.slice(1)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Features Filter */}
                  <div>
                    <label className="text-sm font-bold text-slate-700 mb-3 block">
                      Features
                    </label>
                    <div className="space-y-2.5 max-h-48 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-slate-200">
                      {allFeatures.map((feature) => (
                        <div
                          key={feature}
                          className="flex items-center group cursor-pointer"
                        >
                          <div className="relative flex items-center">
                            <input
                              type="checkbox"
                              id={feature}
                              checked={selectedFeatures.includes(feature)}
                              onChange={() => handleFeatureToggle(feature)}
                              className="peer h-4 w-4 cursor-pointer appearance-none rounded border border-slate-300 checked:bg-blue-600 checked:border-blue-600 transition-all"
                            />
                            <svg
                              className="absolute w-3 h-3 text-white p-0.5 pointer-events-none hidden peer-checked:block"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth="4"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                          </div>
                          <label
                            htmlFor={feature}
                            className="ml-2 text-sm text-slate-600 cursor-pointer group-hover:text-slate-900 transition-colors"
                          >
                            {feature}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Reset Button */}
                  <button
                    onClick={handleResetFilters}
                    className="w-full py-2 px-4 border border-slate-200 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all"
                  >
                    Reset Filters
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Cars Grid */}
          <div className="lg:col-span-3">
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm text-slate-500 font-medium">
                Showing{" "}
                <span className="text-slate-900">{filteredCars.length}</span> of{" "}
                {SAMPLE_CARS.length} cars
              </p>
            </div>
            <CarGrid
              cars={filteredCars}
              onBooking={handleBooking}
              emptyMessage="No cars match your filters. Try adjusting your search criteria."
            />
          </div>
        </div>
      </main>
    </div>
  );
}
