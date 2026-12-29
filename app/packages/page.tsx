
"use client";

import { useEffect, useState } from "react";

import type { Package } from "@/app/types/package";

import PackageCard from "@/app/components/PackageCard";
import RegionFilter from "@/app/components/RegionFilter";
import SortButton from "@/app/components/SortButton";

// Loading Placeholder Card
function LoadingCard() {
  return (
    <div className="animate-pulse rounded-xl bg-white p-4 shadow-md">
      <div className="mb-4 h-48 rounded-lg bg-gray-300"></div>
      <div className="mb-3 h-5 w-3/4 rounded bg-gray-300"></div>
      <div className="mb-3 h-4 w-1/2 rounded bg-gray-200"></div>
      <div className="mb-4 h-5 w-1/3 rounded bg-gray-300"></div>
      <div className="h-10 w-full rounded-lg bg-gray-300"></div>
    </div>
  );
}

export default function PackagesPage() {
  // State 1: Store package data
  const [packages, setPackages] = useState<Package[]>([]);

  // State 2: Track loading
  const [loading, setLoading] = useState(true);

  // State 3: Store errors
  const [error, setError] = useState<string | null>(null);

  // State 4: Track retry attempts
  const [retryCount, setRetryCount] = useState(0);

  // Fetch packages from API
  useEffect(() => {
    async function getPackages() {
      try {
        const response = await fetch("/api/packages");
        //const response = await fetch("/api/wrong-url");

        if (!response.ok) {
          throw new Error("Failed to fetch packages");
        }

        const data = await response.json();
        setPackages(data);

      } catch (err) {
        setError("Something went wrong");

      } finally {
        setLoading(false);
      }
    }

    getPackages();
  }, [retryCount]);

  // Try again handler
  const handleRetry = () => {
    setError(null);
    setLoading(true);
    setRetryCount((previousCount) => previousCount + 1);
  };

  // Store selected region
  const [selectedRegion, setSelectedRegion] = useState("All");

  // Store sorting state
  const [isSorted, setIsSorted] = useState(false);

  // Update selected region
  const handleRegionChange = (region: string) => {
    setSelectedRegion(region);
  };

  // Sort packages by price
  const handleSort = () => {
    setIsSorted(true);
  };

  // Filter packages according to selected region
  const filteredPackages = packages.filter((item) => {
    return (
      selectedRegion === "All" ||
      item.region === selectedRegion
    );
  });

  // Sort filtered packages by price
  const displayedPackages = isSorted
    ? [...filteredPackages].sort(
        (a, b) => a.priceAed - b.priceAed
      )
    : filteredPackages;

  // Loading condition
  if (loading) {
    return (
      <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-8 lg:px-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <LoadingCard key={index} />
          ))}
        </div>
      </main>
    );
  }

  // Error condition
  if (error) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4">
        <p className="mb-5 text-lg font-semibold text-red-600">
          Something went wrong
        </p>

        <button
          onClick={handleRetry}
          className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          Try again
        </button>
      </main>
    );
  }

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

      {/* Filter and Sort Section */}
      <div className="mb-8 flex flex-col gap-4">
        <RegionFilter
          selectedRegion={selectedRegion}
          onRegionChange={handleRegionChange}
        />

        <SortButton onSort={handleSort} />
      </div>

      {/* Package Cards Grid */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {displayedPackages.map((item) => (
          <PackageCard
            key={item.slug}
            {...item}
          />
        ))}
      </div>

    </main>
  );
}
