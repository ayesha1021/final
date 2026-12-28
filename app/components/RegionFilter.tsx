import type { RegionFilterProps } from "../types/package";

export default function RegionFilter({
  selectedRegion,
  onRegionChange,
}: RegionFilterProps) {

  const regions = ["All", "Asia", "Europe", "Middle East"];

  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-3">
      <h3 className="font-semibold text-slate-700 whitespace-nowrap">
        Filter by Region
      </h3>

      <div className="flex flex-wrap gap-2">

        {regions.map((region) => (
          <button
            key={region}
            onClick={() => onRegionChange(region)}
            className={`rounded-full px-5 py-2 text-sm font-medium transition duration-300 ${
              selectedRegion === region
                ? "bg-blue-600 text-white shadow-md"
                : "bg-white text-slate-700 hover:bg-blue-100"
            }`}
          >
            {region}
          </button>
        ))}

      </div>
    </div>
  );
}