// "use client";

import CarCard from "@/components/CarCard";
import CarsListing from "@/components/CarListing";
import CarSearch from "@/components/CarSearch";
import Hero from "@/components/Hero";
import SearchBar from "@/components/SearcBar";
import { fetchCars } from "@/utils";
import Image from "next/image";
// import { useState } from "react";

export default async function Home() {
  const allCars = await fetchCars();
  console.log(allCars);

  // const isDataEmpty =
  //   !Array.isArray(allCars) || allCars.length === 0 || !allCars;

  // search states
  // const [manufacturer, setManufacturer] = useState("");
  // const [model, setModel] = useState("");

  return (
    <div className="overflow-hidden">
      <Hero />

      <div className="mt-12 padding-x padding-y max-width" id="discover">
        <div className="home__text-container">
          <h1 className="text-4xl font-extrabold">Car Catalogue</h1>
          <p>Explore the cars you might like</p>
        </div>

        <div className="home__filters">
          {/* <CarSearch /> */}
          <CarsListing />

          {/* <div className="home__filter-container"> */}
          {/* <CustomFilter title="fuel" options={fuels} setFilter={setFuel} />
            <CustomFilter title="year" options={yearsOfProduction} setFilter={setYear} /> */}
          {/* </div> */}
        </div>

        {/* {isDataEmpty ? (
          <div className="home__error-container">
            <h2 className="text-black text-xl font-bold">No results</h2>
            <p>{allCars?.message}</p>
          </div>
        ) : (
          <section>
            <div className="home__cars-wrapper">
              {allCars?.map((car, index) => (
                <CarCard key={`${car.make}-${car.model}-${index}`} car={car} />
              ))}
            </div>
          </section>
        )} */}
      </div>
    </div>
  );
}
