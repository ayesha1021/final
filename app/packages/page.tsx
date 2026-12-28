
import packagesData from "@/app/data/packages.json";
import type { Package } from "@/app/types/package";
import PackageCard from "@/app/components/PackageCard";

const packages = packagesData as Package[];

export default function PackagesPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-5 py-10">
      <h1 className="mb-8 text-3xl font-bold text-slate-800">
        Our Holiday Packages
      </h1>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {packages.map((item) => (
          <PackageCard key={item.slug} {...item} />
        ))}
      </div>
    </main>
  );
}
