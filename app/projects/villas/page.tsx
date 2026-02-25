// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import { MapPin, Building2, Download } from "lucide-react";

// /* ================= PROJECT DATA ================= */
// const projects = [
//   {
//     slug: "ira-urban-ranch",
//     name: "IRA - Urban Ranch",
//     location: "Kongara Kalan, Adibatla",
//     city: "Hyderabad",
//     bhk: "Luxury Villas at Adibatla",
//     size: "3807 – 4927 sft",
//     luxury: "Premium",
//     image: "/images/villas/ira-urban.jpg",
//     brochure:
//       "https://irarealty.in/cms/assets/uploads/1af548b27edb8822b2b2b89ed95331b6.pdf",
//   },
//   {
//     slug: "ira-the-square",
//     name: "IRA - The Square",
//     location: "Kongara Kalan, Adibatla",
//     city: "Hyderabad",
//     bhk: "3BHK & 4BHK",
//     size: "3700 sft E & W Facing",
//     luxury: "Premium",
//     image: "/images/villas/ira-square.jpg",
//     brochure:
//       "https://irarealty.in/cms/assets/uploads/1af548b27edb8822b2b2b89ed95331b6.pdf",
//     externalLink: "https://thesquare.irarealty.in/"
//   },
//   {
//     slug: "ira-elevate",
//     name: "IRA - Elevate",
//     location: "Mamidipally, Hyderabad",
//     city: "Hyderabad",
//     bhk: "Ultra-Luxury Villas",
//     size: "6103 – 6125 sft",
//     luxury: "Ultra-Luxury",
//     image: "/images/villas/ira-elevate.jpg",
//     brochure:
//       "https://irarealty.in/cms/assets/uploads/1af548b27edb8822b2b2b89ed95331b6.pdf",
//   },

//   // ================= BANGALORE =================
//   {
//     slug: "ira-by-the-banks",
//     name: "IRA – By the Banks",
//     location: "Attibele, Bengaluru",
//     city: "Bangalore",
//     bhk: "Premium Villas at Attibele",
//     size: "3000 – 3500 sft",
//     luxury: "Premium",
//     image: "/images/villas/ira-bangalore.jpg",
//     brochure:
//       "https://irarealty.in/cms/assets/uploads/1af548b27edb8822b2b2b89ed95331b6.pdf",
//   },
// ];

// /* ================= PAGE ================= */
// export default function VillasPage() {
//   const [cityFilter, setCityFilter] = useState("Hyderabad");

//   const filteredProjects = projects.filter(
//     (p) => p.city === cityFilter
//   );

//   return (
//     <main className="bg-white">
//       {/* ================= HERO ================= */}
//       <section className="relative h-[90vh]">
//         <img
//           src="/images/apartment-slide.jpg"
//           alt="Villas"
//           className="absolute inset-0 w-full h-full object-cover"
//         />
//         <div className="absolute inset-0 bg-black/20" />

//         <div className="absolute top-24 left-4 md:left-8 max-w-md backdrop-blur-md bg-black/50 text-white p-6 md:p-8 rounded-xl">
//           <h1 className="text-3xl font-serif mb-4">VILLAS</h1>
//           <p className="text-sm text-gray-200">
//             All villas of IRA Realty are passionately built with uncompromising
//             quality and perfected with care.
//           </p>
//         </div>

//         {/* INFO STRIP */}
//         <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-[90%] md:w-[85%] bg-white rounded-xl shadow-xl">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-6 px-6 md:px-10 text-center">
//             <div className="flex justify-center gap-4 items-center">
//               <img
//              src="/images/icon1.jpg"
//              alt="Icon"
// className="w-10"
// />

//               <p className="font-medium">Pan-India</p>
//             </div>
//             <div className="flex justify-center gap-4 items-center">
//               <img
//   src="/images/icon2.jpg"
//   alt="Icon"
//   className="w-10"
// />

//               <p className="font-medium">
//                 267, 330, 497 Sq.Yards & Above Villas
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       <div className="h-24" />

//       {/* ================= PROJECTS ================= */}
//       <section className="mx-auto w-[92%] md:w-[85%] py-16">
//         {/* HEADER + FILTER */}
//         <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">
//           <h2 className="text-3xl md:text-4xl font-serif text-[#2f2b7c]">
//             PROJECTS IN {cityFilter.toUpperCase()}
//           </h2>

//           <select
//             value={cityFilter}
//             onChange={(e) => setCityFilter(e.target.value)}
//             aria-label="Filter by city"
//             className="border rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2f2b7c]"
//           >
//             <option value="Hyderabad">Hyderabad</option>
//             <option value="Bangalore">Bangalore</option>
//             <option value="Kalaburagi (Gulbarga)">Kalaburagi (Gulbarga)</option>
//           </select>
//         </div>

//         {/* PROJECT CARDS */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
//           {filteredProjects.map((p) => (
//             <div
//               key={p.slug}
//               className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col"
//             >
//               <div className="relative h-[280px]">
//                 <img
//                   src={p.image}
//                   alt={p.name}
//                   className="absolute inset-0 w-full h-full object-cover"
//                 />
//                 <span className="absolute top-4 right-4 bg-[#2f2b7c] text-white text-xs px-4 py-1 rounded-full">
//                   Ongoing
//                 </span>
//               </div>

//               <div className="p-6 flex flex-col flex-1">
//                 <h3 className="text-xl font-semibold mb-4">
//                   {p.name}
//                 </h3>

//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 text-sm text-gray-700">
//                   <p className="flex items-center gap-2">
//                     <MapPin size={16} className="text-orange-400" />
//                     {p.location}
//                   </p>

//                   <p className="flex items-center gap-2">
//                     <Building2 size={16} className="text-orange-400" />
//                     {p.bhk}
//                   </p>

//                   <p>
//                     <span className="font-medium">Unit Size :</span>{" "}
//                     {p.size}
//                   </p>

//                   <p>
//                     <span className="font-medium">Luxury Level :</span>{" "}
//                     {p.luxury}
//                   </p>
//                 </div>

//                 <div className="mt-auto pt-6 flex flex-col sm:flex-row gap-4">
//                   <Link
//                     href={`/villas/${p.slug}`}
//                     className="bg-[#2f2b7c] text-white px-6 py-3 rounded-md text-center text-sm"
//                   >
//                     View Project Details
//                   </Link>

//                   <a
//                     href={p.brochure}
//                     target="_blank"
//                     className="border border-[#2f2b7c] text-[#2f2b7c] px-6 py-3 rounded-md flex items-center justify-center gap-2 text-sm"
//                   >
//                     Download Brochure
//                     <Download size={16} />
//                   </a>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>
//     </main>
//   );
// }

"use client";

import Link from "next/link";
import { MapPin, Building2, Download } from "lucide-react";
import { useState, useEffect } from "react";

export default function VillasPage() {
  const [data, setData] = useState<any>(null);
  const [cityFilter, setCityFilter] = useState("Hyderabad");

  useEffect(() => {
    fetch(
      "https://irarealty.in/cms/api/Project/getCategoryDetail/villas"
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

  // ✅ CORRECT FILTER USING location_id
  const filteredProjects =
    section_card?.filter((p: any) => {
      if (cityFilter === "All") return true;

      if (cityFilter === "Hyderabad") {
        return p.location_id === "1";
      }

      if (cityFilter === "Bangalore") {
        return p.location_id === "2";
      }

      return false;
    }) || [];

  return (
    <main className="bg-white">
      {/* ================= HERO ================= */}
      <section className="relative h-[90vh]">
        <img
          src={bg_image}
          alt="Villas"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20" />

        <div className="absolute top-24 left-4 md:left-8 max-w-md backdrop-blur-md bg-black/50 text-white p-6 md:p-8 rounded-xl">
          <h1 className="text-3xl font-serif mb-4">VILLAS</h1>
          <p className="text-sm text-gray-200">
            {description}
          </p>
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
            <option value="All">All</option>
            <option value="Hyderabad">Hyderabad</option>
            <option value="Bangalore">Bangalore</option>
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
              <div className="relative h-[280px] md:h-[380px]">
                <img
                  src={p.feature_img}
                  alt={p.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <span className="absolute top-4 right-4 bg-[#2f2b7c] text-white text-xs px-4 py-1 rounded-full">
                  {p.status}
                </span>
              </div>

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
                    <span className="font-medium">Unit Size :</span>{" "}
                    {p.unit_size}
                  </p>

                  <p>
                    <span className="font-medium">Luxury Level :</span>{" "}
                    {p.level}
                  </p>
                </div>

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
                    rel="noopener noreferrer"
                    className="border border-[#2f2b7c] text-[#2f2b7c] px-6 py-3 rounded-md flex items-center justify-center gap-2 text-sm"
                  >
                    Download Brochure
                    <Download size={16} />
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
