import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-8 bg-gray-100">
      <h1 className="text-4xl font-bold">IRA Realty</h1>

      <div className="grid grid-cols-2 gap-6">
        <Link
          href="/apartments"
          className="bg-white px-8 py-4 rounded shadow text-center font-medium hover:bg-indigo-700 hover:text-white"
        >
          Apartments
        </Link>

        <Link
          href="/villas"
          className="bg-white px-8 py-4 rounded shadow text-center font-medium hover:bg-indigo-700 hover:text-white"
        >
          Villas
        </Link>

        <Link
          href="/townships"
          className="bg-white px-8 py-4 rounded shadow text-center font-medium hover:bg-indigo-700 hover:text-white"
        >
          Townships
        </Link>

        <Link
          href="/commercial"
          className="bg-white px-8 py-4 rounded shadow text-center font-medium hover:bg-indigo-700 hover:text-white"
        >
          Commercial
        </Link>
      </div>
    </div>
  );
}
