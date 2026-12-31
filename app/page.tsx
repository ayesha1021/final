
// import { redirect } from "next/navigation";

// export default function Home() {
//   redirect("/packages");
// }

import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-6 text-center">

      <h1 className="mb-5 text-4xl font-bold text-slate-800">
        Explore the World with Us!
      </h1>

      <p className="mb-8 max-w-2xl text-lg text-slate-600">
        Discover amazing destinations, explore beautiful places,
        and find the perfect holiday package for your next adventure.
      </p>

      <Link
        href="/packages"
        className="rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white transition hover:bg-blue-700"
      >
        Explore Packages
      </Link>

    </main>
  );
}
