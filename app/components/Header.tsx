import Link from "next/link";
export default function Header () {
    return(
        <header className="bg-white shadow-md">
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                <Link href="/" className="text-xl font-bold text-blue-600">Holiday Packages</Link>
                <div className="flex gap-6">
                    <Link href="/" className="font-medium text-gray-700 hover:text-blue-600">Home</Link>
                    <Link href="/packages" className="font-medium text-gray-700 hover:text-blue-600">Packages</Link>

                </div>
            </nav>

        </header>
    );
}