
import Link from "next/link";
import type { Package } from "@/app/types/package";
import Image from "next/image";
export default function PackageCard(props: Package) {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-md transition duration-300 hover:shadow-xl">

      <Image
        src={props.imageUrl}
        alt={props.title}
        width={400}
        height={250}
        className="h-56 w-full object-cover"
      />

      {/* Card Content */}
      <div className="p-5">

        <h2 className="mb-2 text-xl font-bold text-slate-800">
          {props.title}
        </h2>

        <p className="mb-3 text-sm text-slate-500">
          {props.destination}
        </p>

        <p className="mb-4 text-sm text-slate-600">
          {props.nights} Nights
        </p>

        <p className="text-sm text-slate-500">From</p>

        <p className="mb-5 text-2xl font-bold text-blue-600">
          AED {props.priceAed}
        </p>

        <div className="flex flex-col gap-4">

          <Link
            href={`/packages/${props.slug}`}
            className="rounded-lg bg-blue-600 px-5 py-3 text-center font-semibold text-white hover:bg-blue-700"
          >
            View Details
          </Link>

          {/* <QuoteButton /> */}

        </div>
      </div>
    </div>
  );
}
