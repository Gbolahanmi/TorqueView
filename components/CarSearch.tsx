"use client";

import { useState, useMemo } from "react";
import {
  useMakes,
  useModelsForMakeYear,
  useVehicleTypesForMake,
} from "@/hooks/useNHTSA";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2 } from "lucide-react";

export default function CarSearch() {
  const [selectedMake, setSelectedMake] = useState<string | null>(null);
  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [selectedModel, setSelectedModel] = useState<string | null>(null);

  const { data: makes, loading: makesLoading } = useMakes();
  const { data: models, loading: modelsLoading } = useModelsForMakeYear(
    selectedMake,
    selectedYear,
  );

  // Only fetch vehicle types after make is selected
  const { data: vehicleTypes } = useVehicleTypesForMake(selectedMake);

  // Generate year options (last 20 years)
  const currentYear = new Date().getFullYear();
  const years = useMemo(
    () => Array.from({ length: 20 }, (_, i) => currentYear - i),
    [currentYear],
  );

  const handleSearch = () => {
    if (selectedMake && selectedYear && selectedModel) {
      console.log("Searching for:", {
        make: selectedMake,
        year: selectedYear,
        model: selectedModel,
      });
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6 bg-card rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-card-foreground">
        Find Your Perfect Car
      </h2>

      <div className="space-y-4">
        {/* Make Selection */}
        <div>
          <label className="block text-sm font-medium mb-2">Car Make</label>
          <Select value={selectedMake || ""} onValueChange={setSelectedMake}>
            <SelectTrigger disabled={makesLoading}>
              <SelectValue
                placeholder={
                  makesLoading ? "Loading..." : "Select a manufacturer..."
                }
              />
            </SelectTrigger>
            <SelectContent>
              {!makes || makes.length === 0 ? (
                <div className="p-2 text-center text-sm text-gray-500">
                  {makesLoading ? (
                    <div className="flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Loading makes...
                    </div>
                  ) : (
                    "No makes available"
                  )}
                </div>
              ) : (
                makes.map((make) => (
                  <SelectItem key={make.Make_ID} value={make.Make_Name}>
                    {make.Make_Name}
                  </SelectItem>
                ))
              )}
            </SelectContent>
          </Select>
        </div>

        {/* Year Selection */}
        <div>
          <label className="block text-sm font-medium mb-2">Model Year</label>
          <Select
            value={selectedYear?.toString() || ""}
            onValueChange={(val) => setSelectedYear(parseInt(val))}
            disabled={!selectedMake}
          >
            <SelectTrigger>
              <SelectValue
                placeholder={
                  !selectedMake ? "Select make first..." : "Select a year..."
                }
              />
            </SelectTrigger>
            <SelectContent>
              {years.map((year) => (
                <SelectItem key={year} value={year.toString()}>
                  {year}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Model Selection */}
        <div>
          <label className="block text-sm font-medium mb-2">Model</label>
          <Select
            value={selectedModel || ""}
            onValueChange={setSelectedModel}
            disabled={!selectedMake || !selectedYear || modelsLoading}
          >
            <SelectTrigger>
              <SelectValue
                placeholder={
                  !selectedMake || !selectedYear
                    ? "Select make and year first..."
                    : modelsLoading
                      ? "Loading models..."
                      : "Select a model..."
                }
              />
            </SelectTrigger>
            <SelectContent>
              {!models || models.length === 0 ? (
                <div className="p-2 text-center text-sm text-gray-500">
                  {modelsLoading ? (
                    <div className="flex items-center justify-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin" />
                    </div>
                  ) : (
                    "No models found"
                  )}
                </div>
              ) : (
                models.map((model) => (
                  <SelectItem key={model.Model_ID} value={model.Model_Name}>
                    {model.Model_Name}
                  </SelectItem>
                ))
              )}
            </SelectContent>
          </Select>
        </div>

        {/* Search button */}
        <button
          onClick={handleSearch}
          disabled={
            !selectedMake || !selectedYear || !selectedModel || modelsLoading
          }
          className="w-full mt-6 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {modelsLoading ? "Loading..." : "Search Available Cars"}
        </button>
      </div>

      {/* Display Vehicle Types Info */}
      {vehicleTypes && vehicleTypes.length > 0 && selectedMake && (
        <div className="mt-6 p-4 bg-muted rounded">
          <h3 className="font-semibold mb-2">
            Available Vehicle Types for {selectedMake}
          </h3>
          <div className="flex flex-wrap gap-2">
            {vehicleTypes.map((type) => (
              <span
                key={type.VehicleTypeId}
                className="px-3 py-1 bg-primary text-primary-foreground rounded-full text-sm"
              >
                {type.VehicleName}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
