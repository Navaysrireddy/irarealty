'use client';

import { useEffect, useState } from "react";
import Link from "next/link";
import { MapPin, Building2, Download } from "lucide-react";

export default function ApartmentsPage() {
  const [hero, setHero] = useState<any>(null);
  const [projects, setProjects] = useState<any[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<any[]>([]);
  const [activeCity, setActiveCity] = useState<string>("Hyderabad");

  // City keyword mapping (IMPORTANT FIX)
  const cityMap: any = {
    Hyderabad: ["hyderabad", "kokapet", ],
   
  };

  useEffect(() => {
    fetch("https://irarealty.in/cms/api/Project/getCategoryDetail/apartments")
      .then(res => res.json())
      .then(res => {
        const data = res.category_detail;
        setHero(data);

        const allProjects = data.section_card || [];
        setProjects(allProjects);

        // Default filter (Hyderabad)
        const defaultFiltered = allProjects.filter((p: any) => {
          const location = p.location?.toLowerCase() || "";

          return cityMap["Hyderabad"].some((keyword: string) =>
            location.includes(keyword)
          );
        });

        setFilteredProjects(defaultFiltered);
      })
      .catch(err => console.error(err));
  }, []);

  const handleCityChange = (city: string) => {
    setActiveCity(city);

    const filtered = projects.filter(p => {
      const location = p.location?.toLowerCase() || "";

      return cityMap[city]?.some((keyword: string) =>
        location.includes(keyword)
      );
    });

    setFilteredProjects(filtered);
  };

  if (!hero) {
    return <div className="p-10 text-center">Loading apartments...</div>;
  }

  return (
    <main className="bg-white">

      {/* ================= HERO ================= */}
      <section className="relative h-[60vh] md:h-[85vh]">
        <img
          src={hero.bg_image}
          className="absolute inset-0 w-full h-full object-cover"
          alt="Hero"
        />
        <div className="absolute inset-0 bg-black/30" />

        <div className="absolute top-16 md:top-24 left-4 md:left-10 
                        max-w-[90%] md:max-w-lg 
                        bg-black/70 text-white 
                        p-5 md:p-8 rounded-xl">
          <h1 className="text-2xl md:text-4xl font-serif mb-3 md:mb-4">
            {hero.category_name}
          </h1>
          <p className="text-xs md:text-sm leading-relaxed">
            {hero.description}
          </p>
        </div>
      </section>

      {/* ================= KEY POINTS ================= */}
      <div className="w-[90%] md:w-[75%] mx-auto 
                      bg-white rounded-xl shadow-xl 
                      mt-4 md:-mt-10 relative z-10 
                      px-6 md:px-40 py-2 md:py-4">

        <div className="flex flex-col md:flex-row 
                        items-start md:items-center 
                        justify-between 
                        gap-6 md:gap-12">

          {hero.key_points?.map((k: any, i: number) => (
            <div key={i} className="flex items-center gap-4 flex-1">
              <div className="w-12 h-8 md:w-17 md:h-17 
                              flex items-center justify-center 
                              flex-shrink-0">
                <img
                  src={k.icon}
                  className="w-14 h-14 md:w-10 md:h-10 object-contain"
                  alt="icon"
                />
              </div>

              <div>
                {k.label && (
                  <p className="text-xs text-gray-400 uppercase tracking-wide">
                    {k.label}
                  </p>
                )}
                <p className="text-sm md:text-base font-semibold text-gray-800">
                  {k.message}
                </p>
              </div>
            </div>
          ))}

        </div>
      </div>

      <div className="h-10 md:h-20" />

      {/* ================= PROJECTS ================= */}
      <section className="mx-auto w-[90%] md:w-[75%] py-8 md:py-16">

        {/* Heading + Dropdown */}
        <div className="flex items-center justify-between mb-6 md:mb-12">

          <h2 className="text-2xl md:text-4xl font-serif text-[#2f2b7c]">
            PROJECTS IN {activeCity.toUpperCase()}
          </h2>

          <select
            value={activeCity}
            onChange={(e) => handleCityChange(e.target.value)}
            className="border border-gray-400 
                       px-6 py-2 rounded-md 
                       text-sm bg-white"
          >
            <option value="Hyderabad">Hyderabad</option>
            <option value="Bangalore">Bangalore</option>
            <option value="Kalaburagi">Kalaburagi (Gulbarga)</option>
          </select>

        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">

          {filteredProjects.length > 0 ? (
            filteredProjects.map(p => (
              <div
                key={p.project_id}
                className="bg-white rounded-xl shadow-lg overflow-hidden 
                           flex flex-col transition hover:shadow-2xl duration-300"
              >

                <div className="relative h-[220px] md:h-[380px]">
                  <img
                    src={p.feature_img}
                    className="absolute inset-0 w-full h-full object-cover"
                    alt={p.title}
                  />
                  <span className="absolute top-4 right-4 
                                   bg-[#2f2b7c] text-white 
                                   text-xs px-4 py-1 rounded-full">
                    {p.status}
                  </span>
                </div>

                <div className="p-5 md:p-6 flex flex-col flex-1">
                  <h3 className="text-lg md:text-xl font-semibold mb-4">
                    {p.title}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 
                                  gap-2 md:gap-3 
                                  text-xs md:text-sm text-gray-700">

                    <p className="flex items-center gap-2">
                      <MapPin size={14} /> {p.location}
                    </p>

                    <p className="flex items-center gap-2">
                      <Building2 size={14} /> {p.feature}
                    </p>

                    <p><b>Unit Size:</b> {p.unit_size}</p>
                    <p><b>Luxury:</b> {p.level}</p>
                  </div>

                  <div className="mt-auto pt-5 flex flex-col sm:flex-row gap-3">
                    <Link
                      href={`/projects/${p.slug}`}
                      className="bg-[#2f2b7c] text-white 
                                 px-6 py-3 rounded-md 
                                 text-xs md:text-sm text-center"
                    >
                      View Project Details
                    </Link>

                    {p.brochure_link && (
                      <a
                        href={p.brochure_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border border-[#2f2b7c] text-[#2f2b7c] 
                                   px-6 py-3 rounded-md 
                                   flex items-center justify-center gap-2 
                                   text-xs md:text-sm"
                      >
                        Download <Download size={14} />
                      </a>
                    )}
                  </div>
                </div>

              </div>
            ))
          ) : (
            <p className="text-gray-500">
              No projects found in this city.
            </p>
          )}

        </div>
      </section>

    </main>
  );
}