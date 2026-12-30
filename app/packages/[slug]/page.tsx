
import packagesData from "@/app/data/packages.json";
import type { Package } from "@/app/types/package";
import { notFound } from "next/navigation";
import Link from "next/link";
import QuoteForm from "@/app/components/QuoteForm";


type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

const packages = packagesData as Package[];

export function generateStaticParams() {
  return packages.map((item) => ({
    slug: item.slug,
  }));
}

export default async function PackageDetail({
  params,
}: PageProps) {

  // Get the slug from the URL
  const { slug } = await params;

  // Find the package matching the slug
  const selectedPackage = packages.find(
    (item) => item.slug === slug
  );

  // If package does not exist, show 404
  if (!selectedPackage) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gray-50 px-5 py-10">

      <div className="mx-auto max-w-4xl rounded-2xl bg-white p-8 shadow-lg">

        <Link
          href="/packages"
          className="text-blue-600 hover:underline"
        >
          ← Back to Packages
        </Link>

        <h1 className="mt-6 text-3xl font-bold">
          {selectedPackage.title}
        </h1>

        <p className="mt-3 text-gray-500">
          Destination: {selectedPackage.destination}
        </p>

        <p className="mt-2">
          Nights: {selectedPackage.nights}
        </p>

        <p className="mt-2 font-bold text-blue-600">
          From AED {selectedPackage.priceAed}
        </p>

        {/* Package Highlights */}
        <section className="mt-8">
          <h2 className="mb-4 text-xl font-bold">
            Package Highlights
          </h2>

          <ul className="list-disc space-y-2 pl-6 text-gray-600">
            {selectedPackage.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </section>

        {/* What's Included */}
        <section className="mt-8">
          <h2 className="mb-4 text-xl font-bold">
            <h2>What&apos;s Included</h2>
          </h2>

          <ul className="list-disc space-y-2 pl-6 text-gray-600">
            {selectedPackage.includes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        {/* Request a Quote */}
        <div className="mt-8">
           <QuoteForm
              packageName={selectedPackage.title}
              priceAed={selectedPackage.priceAed}
             />
        </div>

      </div>
    </main>
  );
}
