import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-row items-center justify-center gap-8 bg-gray-100">
      <h1 className="text-4xl font-bold">IRA Realty</h1>

      <div className="grid grid-cols-2 gap-6">
        <Link
          href="/apartments"
          className="bg-white px-8 py-4 rounded shadow text-center font-medium "
        >
          Apartments
        </Link>

        <Link
          href="/villas"
          className="bg-white px-8 py-4 rounded shadow text-center font-medium "
        >
          Villas
        </Link>

        <Link
          href="/townships"
          className="bg-white px-8 py-4 rounded shadow text-center font-medium "
        >
          Townships
        </Link>

        <Link
          href="/commercial"
          className="bg-white px-8 py-4 rounded shadow text-center font-medium"
        >
          Commercial
        </Link>
        

        <Link
          href="/projects/farm"
          className="bg-white px-8 py-4 rounded shadow text-center font-medium "
        >
          Farm
        </Link>
        <Link
          href="/media"
          className="bg-white px-8 py-4 rounded shadow text-center font-medium "
        >
          media
        </Link>
          
        <Link
          href="/media"
          className="bg-white px-8 py-4 rounded shadow text-center font-medium "
        >
          blogs
        </Link>

      </div>
    </div>
  );
}