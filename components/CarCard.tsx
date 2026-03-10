"use client";

import { useState } from "react";
import Image from "next/image";
import { CarListing } from "@/lib/car-data";
import { formatPrice } from "@/lib/format-price";
import {
  ChevronLeft,
  ChevronRight,
  Star,
  Fuel,
  Zap,
  Users,
  Gauge,
  Heart,
} from "lucide-react";

interface CarCardProps {
  car: CarListing;
  onBooking?: (carId: string) => void;
}

export default function CarCard({ car, onBooking }: CarCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorited, setIsFavorited] = useState(false);

  const handlePreviousImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? car.images.length - 1 : prev - 1,
    );
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) =>
      prev === car.images.length - 1 ? 0 : prev + 1,
    );
  };

  const handleBooking = () => {
    if (onBooking) {
      onBooking(car.id);
    }
  };

  return (
    /* REPLACED <Card> with <div> */
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300 h-full flex flex-col">
      {/* Image Gallery */}
      <div className="relative bg-slate-100 aspect-video overflow-hidden group">
        <Image
          src={car.images[currentImageIndex]}
          alt={`${car.year} ${car.make} ${car.model}`}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Image Navigation */}
        {car.images.length > 1 && (
          <>
            <button
              onClick={handlePreviousImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              aria-label="Next image"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

        {/* Image Indicators */}
        {car.images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
            {car.images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentImageIndex
                    ? "bg-white w-6"
                    : "bg-white/50 hover:bg-white/75"
                }`}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>
        )}

        {/* Availability Badge - REPLACED <Badge> with <span> */}
        <div className="absolute top-3 left-3">
          <span
            className={`px-2.5 py-0.5 rounded-full text-xs font-semibold text-white shadow-sm ${
              car.available ? "bg-emerald-600" : "bg-rose-600"
            }`}
          >
            {car.available ? "Available" : "Unavailable"}
          </span>
        </div>

        {/* Favorite Button */}
        <button
          onClick={() => setIsFavorited(!isFavorited)}
          className="absolute top-3 right-3 bg-white/90 hover:bg-white p-2 rounded-full shadow-sm transition-colors"
          aria-label="Add to favorites"
        >
          <Heart
            className={`w-5 h-5 ${
              isFavorited ? "fill-red-500 text-red-500" : "text-slate-600"
            }`}
          />
        </button>
      </div>

      {/* REPLACED <CardContent> with <div> */}
      <div className="p-5 flex-1 flex flex-col">
        {/* Car Title */}
        <div className="mb-3">
          <h3 className="text-xl font-bold text-slate-900">
            {car.year} {car.make} {car.model}
          </h3>
          <p className="text-sm text-slate-500">
            License: {car.licensePlate} • {car.mileage.toLocaleString()} miles
          </p>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-4">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(car.rating)
                    ? "fill-amber-400 text-amber-400"
                    : "text-slate-300"
                }`}
              />
            ))}
          </div>
          <span className="text-sm font-semibold text-slate-700">
            {car.rating}
          </span>
          <span className="text-sm text-slate-500">
            ({car.reviews} reviews)
          </span>
        </div>

        {/* Key Specs */}
        <div className="grid grid-cols-2 gap-y-3 gap-x-2 mb-4 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <Fuel className="w-4 h-4 text-slate-400" />
            <span>{car.specs.fuelType}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <Zap className="w-4 h-4 text-slate-400" />
            <span>{car.specs.transmission}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <Users className="w-4 h-4 text-slate-400" />
            <span>{car.specs.seats} Seats</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <Gauge className="w-4 h-4 text-slate-400" />
            <span>{car.specs.mpg} MPG</span>
          </div>
        </div>

        {/* Features */}
        <div className="mb-6">
          <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400 mb-2">
            Features
          </p>
          <div className="flex flex-wrap gap-1.5">
            {car.features.slice(0, 3).map((feature, index) => (
              /* REPLACED <Badge variant="outline"> with <span> */
              <span
                key={index}
                className="px-2 py-0.5 rounded border border-slate-200 text-xs text-slate-600 bg-slate-50"
              >
                {feature}
              </span>
            ))}
            {car.features.length > 3 && (
              <span className="px-2 py-0.5 rounded border border-slate-200 text-xs text-slate-600 bg-slate-50">
                +{car.features.length - 3} more
              </span>
            )}
          </div>
        </div>

        {/* Pricing and Booking */}
        <div className="mt-auto space-y-3 pt-4 border-t border-slate-100">
          <div className="flex justify-between items-end">
            <div className="flex flex-col">
              <span className="text-xs text-slate-500">Daily Rate</span>
              <span className="text-2xl font-bold text-slate-900">
                {formatPrice(car.dailyRate)}
              </span>
            </div>
            <div className="text-right pb-1">
              <span className="text-xs text-emerald-600 font-medium">
                Free Cancellation
              </span>
            </div>
          </div>

          {/* REPLACED <Button> with <button> */}
          <button
            onClick={handleBooking}
            disabled={!car.available}
            className={`w-full py-3 px-4 rounded-lg font-semibold transition-all duration-200 ${
              car.available
                ? "bg-blue-600 text-white hover:bg-blue-700 active:scale-[0.98] shadow-md shadow-blue-200"
                : "bg-slate-100 text-slate-400 cursor-not-allowed"
            }`}
          >
            {car.available ? "Book Now" : "Currently Unavailable"}
          </button>
        </div>
      </div>
    </div>
  );
}
