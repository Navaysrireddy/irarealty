

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { MapPin, Building2, Download } from "lucide-react";

export default function CommercialPage() {
  const [data, setData] = useState<any>(null);
  const [cityFilter, setCityFilter] = useState("Hyderabad");

  useEffect(() => {
    fetch(
      "https://irarealty.in/cms/api/Project/getCategoryDetail/commercial"
    )
      .then((res) => res.json())
      .then((resData) => {
        console.log("API RESPONSE:", resData);
        setData(resData?.category_detail);
      })
      .catch((err) => console.error(err));
  }, []);

  if (!data)
    return <div className="p-10 text-center">Loading...</div>;

  const { bg_image, description, section_card } = data;

  /* ✅ CORRECT FILTER LOGIC */
  const filteredProjects =
    section_card?.filter((p: any) =>
      p.location?.toLowerCase().includes(cityFilter.toLowerCase())
    ) || [];

  return (
    <main className="bg-white">
      {/* ================= HERO ================= */}
      <section className="relative h-[90vh]">
        <img
          src={bg_image}
          alt="Commercial"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20" />

        <div className="absolute top-24 left-4 md:left-8 max-w-md backdrop-blur-md bg-black/50 text-white p-6 md:p-8 rounded-xl">
          <h1 className="text-3xl font-serif mb-4">COMMERCIAL</h1>
          <p className="text-sm text-gray-200">
            {description}
          </p>
        </div>

        {/* INFO STRIP */}
        <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-[90%] md:w-[85%] bg-white rounded-xl shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-1 gap-6 py-6 px-6 md:px-10 text-center">
            <div className="flex justify-center gap-4 items-center">
              <img src="/images/icon1.jpg" className="w-10" />
              <p className="font-medium">Pan-India</p>
            </div>
          </div>
        </div>
      </section>

      <div className="h-24" />

      {/* ================= PROJECTS ================= */}
      <section className="mx-auto w-[92%] md:w-[75%] py-16">
        {/* HEADER + FILTER */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">
          <h2 className="text-3xl md:text-4xl font-serif text-[#2f2b7c]">
            PROJECTS IN {cityFilter.toUpperCase()}
          </h2>

          <select
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
            className="border rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2f2b7c]"
          >
            <option value="Hyderabad">Hyderabad</option>
            <option value="Bangalore">Bangalore</option>
            <option value="Kalaburagi (Gulbarga)">
              Kalaburagi (Gulbarga)
            </option>
          </select>
        </div>

        {/* PROJECT GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {filteredProjects.length === 0 && (
            <div className="col-span-full text-center text-gray-500">
              No projects found
            </div>
          )}

          {filteredProjects.map((p: any) => (
            <div
              key={p.project_id}
              className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col"
            >
              {/* IMAGE */}
              <div className="relative h-[280px]  md:h-[380px]">
                <img
                  src={p.feature_img}
                  alt={p.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <span className="absolute top-4 right-4 bg-[#2f2b7c] text-white text-xs px-4 py-1 rounded-full">
                  {p.status}
                </span>
              </div>

              {/* CONTENT */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-semibold mb-4">
                  {p.title}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 text-sm text-gray-700">
                  <p className="flex items-center gap-2">
                    <MapPin size={16} className="text-orange-400" />
                    {p.location}
                  </p>

                  <p className="flex items-center gap-2">
                    <Building2 size={16} className="text-orange-400" />
                    {p.feature}
                  </p>

                  <p>
                    <span className="font-medium">Luxury Level :</span>{" "}
                    {p.level}
                  </p>
                </div>

                {/* ACTIONS */}
                <div className="mt-auto pt-6 flex flex-col sm:flex-row gap-4">
                  <Link
                    href={`/projects/${p.slug}`}
                    className="bg-[#2f2b7c] text-white px-6 py-3 rounded-md text-center text-sm"
                  >
                    View Project Details
                  </Link>

                  <a
                    href={p.brochure_link}
                    target="_blank"
                    className="border border-[#2f2b7c] text-[#2f2b7c] px-6 py-3 rounded-md text-center text-sm flex items-center justify-center gap-2"
                  >
                    <Download size={16} />
                    Download Brochure
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
