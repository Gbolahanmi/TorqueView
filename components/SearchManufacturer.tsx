"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";

import { manufacturers } from "@/constants";
import { SearchManufacturerProps } from "@/types";
import { SiVolkswagen } from "react-icons/si";

const SearchManufacturer = (
  {
    // selected,
    // setSelected,
  }: SearchManufacturerProps,
) => {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const filteredManufacturers =
    query === ""
      ? manufacturers
      : manufacturers.filter((item) =>
          item
            .toLowerCase()
            .replace(/\s+/g, "")
            .includes(query.toLowerCase().replace(/\s+/g, "")),
        );

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setHighlightedIndex((prev) =>
          prev < filteredManufacturers.length - 1 ? prev + 1 : prev,
        );
        setIsOpen(true);
        break;
      case "ArrowUp":
        e.preventDefault();
        setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : -1));
        break;
      case "Enter":
        e.preventDefault();
        if (highlightedIndex >= 0) {
          handleSelect(filteredManufacturers[highlightedIndex]);
        }
        break;
      case "Escape":
        e.preventDefault();
        setIsOpen(false);
        setHighlightedIndex(-1);
        break;
      default:
        setIsOpen(true);
    }
  };

  const handleSelect = (manufacturer: string) => {
    // setSelected(manufacturer);
    setQuery(manufacturer);
    setIsOpen(false);
    setHighlightedIndex(-1);
  };

  return (
    <div className="search-manufacturer" ref={containerRef}>
      <div className="relative w-full">
        <button
          type="button"
          className="absolute left-0 top-1/2 -translate-y-1/2 z-20 pl-4"
          onClick={() => setIsOpen(!isOpen)}
        >
          <SiVolkswagen className="w-5 h-5" />
        </button>

        <input
          ref={inputRef}
          type="text"
          className="search-manufacturer__input"
          placeholder="Volkswagen"
          value={/* selected || */ query}
          onChange={(e) => {
            setQuery(e.target.value);
            // setSelected("");
            setIsOpen(true);
            setHighlightedIndex(-1);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          autoComplete="off"
        />

        {/* Dropdown Menu */}
        {isOpen && filteredManufacturers.length > 0 && (
          <div className="search-manufacturer__options">
            {filteredManufacturers.map((manufacturer, index) => (
              <div
                key={manufacturer}
                className={`search-manufacturer__option ${
                  index === highlightedIndex
                    ? "bg-primary-blue text-white"
                    : "text-gray-900 hover:bg-gray-100"
                }`} //  ${selected === manufacturer ? "font-semibold bg-primary-blue-100" : ""}
                onClick={() => handleSelect(manufacturer)}
                onMouseEnter={() => setHighlightedIndex(index)}
                onMouseLeave={() => setHighlightedIndex(-1)}
              >
                {manufacturer}
              </div>
            ))}
          </div>
        )}

        {/* No results message */}
        {isOpen && filteredManufacturers.length === 0 && query !== "" && (
          <div className="search-manufacturer__options">
            <div className="search-manufacturer__option text-gray-500">
              No manufacturers found
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchManufacturer;
