import { CarListing } from "@/lib/car-data";
import CarCard from "./CarCard";
import { AlertCircle } from "lucide-react";

interface CarGridProps {
  cars: CarListing[];
  onBooking?: (carId: string) => void;
  isLoading?: boolean;
  emptyMessage?: string;
}

export default function CarGrid({
  cars,
  onBooking,
  isLoading,
  emptyMessage = "No cars found. Try adjusting your search criteria.",
}: CarGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="bg-muted rounded-lg h-96 animate-pulse" />
        ))}
      </div>
    );
  }

  if (cars.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 px-4 bg-muted/50 rounded-lg">
        <AlertCircle className="w-12 h-12 text-muted-foreground mb-4" />
        <p className="text-lg font-semibold text-foreground mb-2">
          No Cars Available
        </p>
        <p className="text-muted-foreground text-center max-w-md">
          {emptyMessage}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {cars.map((car) => (
        <CarCard key={car.id} car={car} onBooking={onBooking} />
      ))}
    </div>
  );
}
