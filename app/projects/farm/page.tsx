"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";


export default function Farm() {
  const [hero, setHero] = useState<any>(null);
  const [projects, setProjects] = useState<any[]>([]);

const hasFetched = useRef(false);
const [isOpen, setIsOpen] = useState(false);
const [city, setCity] = useState("");


  /* ================= POST: GET EXTENSION KEY ================= */
  async function getExtensionKey() {
    try {
      const res = await fetch(
        "https://extensions.aitopia.ai/extensions/app/get_key",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
          
            app_id: "YOUR_APP_ID",
            app_secret: "YOUR_APP_SECRET",
          }),
        }
      );

      const data = await res.json();
      console.log("EXTENSION KEY:", data);
      return data;
    } catch (err) {
      console.error("GET KEY ERROR:", err);
      return null;
    }
  }

  /* ================= FETCH ALL ================= */
  useEffect(() => {
    if (hasFetched.current) return;
    hasFetched.current = true;

    const fetchAll = async () => {
      try {
        const [farmRes,  keyRes] = await Promise.all([
          fetch(
            "https://irarealty.in/cms/api/Project/getCategoryDetail/farm"
          ),
         
          getExtensionKey(),
        ]);

        const farmData = await farmRes.json();
      

        console.log("EXT KEY RESPONSE:", keyRes);

        const category = farmData?.category_detail;

        setHero(category);
        setProjects(category?.section_card || []);
     
      } catch (err) {
        console.error("API ERROR:", err);
      }
    };

    fetchAll();
  }, []);

  if (!hero) {
    return <p>not found</p>;
  }


const showProjects = city === "Kalaburagi (Gulbarga)";



  return (
    <section  className=" bg-white min-h-screen">

      {/* ================= HERO SECTION ================= */}
      <div className="relative w-full h-[520px] md:h-[690px]">
        {hero?.bg_image && (
          <img
            src={hero.bg_image}
            alt="Farm Hero"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}

       

        <div className="absolute top-[90px] md:top-[140px] left-4 md:left-6 max-w-[90%] md:max-w-md rounded-xl bg-black/50 backdrop-blur-md p-6 md:p-8 text-white">
          <h3 className="font-serif text-[22px] md:text-[28px] uppercase">
            {hero?.category_name}
          </h3>

          <p className="text-ms md:text-sm text-gray-200 mt-3">
            {hero?.description}
          </p>
        </div>
      </div>

      {/* ================= KEY POINT BAR ================= */}
      <div className="relative flex justify-center -mt-8 md:-mt-10 z-10 px-4">
        <div className="w-full md:w-[90%] max-w-5xl bg-white rounded-2xl shadow-xl px-6 py-6">
          <div className="flex flex-col md:flex-row gap-6 justify-center md:justify-start md:ml-[230px]">

            {hero?.key_points?.map((item: any, index: number) => (
              <div key={index} className="flex items-center gap-12">
                {item.icon && (
                  <img
                    src={item.icon}
                    alt="icon"
                    className="w-15 object-contain"
                  />
                )}
                <p className="text-base md:text-lg font-medium text-gray-600">
                  {item.message}
                </p>
              </div>
            ))}

          </div>
        </div>
      </div>

      {/* ================= PROJECTS SECTION ================= */}
      <div className="max-w-6xl mx-auto px-4 md:px-6 pt-16 pb-20 w-full">

       
        {/* HEADER + DROPDOWN */}
<div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-12">

  <h2 className="font-serif text-[26px] md:text-[36px] text-[#2c2c8c] uppercase">
    Projects in {city || "Kalaburagi (Gulbarga)"}
  </h2>

  {/* Custom Dropdown */}
<div className="relative w-[220px]">

  <button
    onClick={(e) => {
      e.stopPropagation();
      setIsOpen(!isOpen);
    }}
    className="w-full border border-gray-400 px-4 py-2 rounded-md text-sm bg-white flex justify-between items-center"
  >
    {city || "Kalaburagi (Gulbarga)"}
    <svg
      className="w-4 h-4 ml-2"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}  />
    </svg>
  </button>

  {isOpen && (
    <div className="absolute right-0 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-md z-50">

      {["Hyderabad", "Bangalore", "Kalaburagi (Gulbarga)"].map((item) => (
        <div
          key={item}
          onClick={() => {
            setCity(item);
            setIsOpen(false);
          }}
          className="px-4 py-2 text-sm cursor-pointer hover:bg-gray-200 transition-colors"
        >
          {item}
        </div>
      ))}

    </div>
  )}
</div>

</div>


      

    
        {showProjects && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {projects.map((p) => (
              <div
                key={p.project_id}
                className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col"
              >
                {/* Card Image */}
                <div className="relative h-[280px]">
                  {p.feature_img && (
                    <img
                      src={p.feature_img}
                      alt={p.title}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  )}

                  <span className="absolute top-4 right-4 bg-[#2c2c8c] text-white text-xs px-4 py-1 rounded-full">
                    {p.status}
                  </span>
                </div>

                {/* Card Content */}
                <div className="p-6 flex flex-col flex-1">

                  <h3 className="text-[20px] md:text-[22px] font-bold text-gray-900 mb-4">
                    {p.title}
                  </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[16px] mb-6">

  {/* LOCATION */}
  <div className="flex items-center gap-3">
    <img
      src="https://irarealty.in/assets/location-icon.jpg"
      alt="Location"
      className="w-5 h-5 object-contain"
    />
    <span className="text-gray-700 font-medium">
      {p.location}
    </span>
  </div>

  {/* FEATURE / DIMENSIONS */}
  <div className="flex items-center gap-3 md:justify-end">
    <img
      src="https://irarealty.in/assets/dimensions-icon.jpg"
      alt="Dimensions"
      className="w-5 h-5 object-contain"
    />
    <span className="text-gray-700 font-medium">
      {p.feature}
    </span>
  </div>

</div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6 text-[15px]">
                    <span>
                      Unit Size :
                      <span className="ml-1 font-medium text-gray-900 text-[17px]">
                        {p.unit_size}
                      </span>
                    </span>

                    <span className="md:text-right">
                      Luxury Level :
                      <span className="ml-1 font-medium text-gray-900 text-[17px]">
                        {p.level}
                      </span>
                    </span>
                  </div>

                  {/* Buttons */}
                  <div className="mt-auto pt-6 flex flex-col sm:flex-row gap-9">
                    <Link
                      href={`/projects/${p.slug}`}
                      className="bg-[#2f2b7c] text-white px-6 py-3 rounded-md text-center text-sm"
                    >
                      View Project Details
                    </Link>

                    {p.brochure_link && (
                     <a
  href={p.brochure_link}
  target="_blank"
  rel="noopener noreferrer"
  className="flex items-center justify-center gap-2 border border-[#2c2c8c] text-[#2c2c8c] px-6 py-3 rounded-lg text-sm font-medium "
>
  Download Brochure

  <img
    src="https://irarealty.in/assets/download-icon.jpg"
    alt="Download"
    className="w-4 h-4 object-contain"
  />
</a>

                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
