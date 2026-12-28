"use client";
import { useState } from "react";
import packages from "@/app/data/packages.json";
import PackageCard from "@/app/components/PackageCard";
import QuoteButton from "@/app/components/QuoteButton";
import RegionFilter from '@/app/components/RegionFilter';
import SortButton from "@/app/components/SortButton";

export default function Home() {
   //Store the selected region
  const[selectedRegion, setSelectedRegion] = useState('All');
  const[isSorted, setIsSorted] = useState(false);

  // Update the selected region
   const handleRegionChange = (region: string) => {
        setSelectedRegion(region);
    };

 //sort trips by price
  const handleSort = () => {
    setIsSorted(true);
  };
  //filtered trips according to selected region
  const filteredPackages = packages.filter((item) => {
    return (
      selectedRegion === 'All' || item.region== selectedRegion
    );
  });
   //sort trips by price
  const displayedPackages = isSorted ?[...filteredPackages].sort((a,b) => a.priceAed -b.priceAed): filteredPackages;
  return (
      <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-8 lg:px-16">

    {/* Page Heading */}
    <div className="mx-auto mb-10 max-w-7xl text-center">
      <h1 className="mb-3 text-3xl font-bold text-slate-800 sm:text-4xl">
        Explore Our Holiday Packages
      </h1>

      <p className="text-slate-500">
        Discover amazing destinations and plan your next adventure.
      </p>
    </div>
    <div className="mx-auto mb-8 flex max-w-7xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
       <RegionFilter
        selectedRegion={selectedRegion}
        onRegionChange={handleRegionChange}
      />
       <SortButton onSort={handleSort} />
       <div className="mx-auto grid max-w-7xl grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
         {displayedPackages.map((item) => (
          <PackageCard 
            key={item.slug}
            {...item}
          />      
      ))}
        </div>

    </div>
    </main>
  );
}