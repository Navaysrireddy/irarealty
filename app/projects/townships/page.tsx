// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import { MapPin, Building2, Download } from "lucide-react";

// /* ================= PROJECT DATA ================= */
// const projects = [
//   // ================= HYDERABAD =================
//   {
//     slug: "ira-ripples",
//     name: "IRA - Ripples",
//     location: "Cheemaladari, Shankarpalli",
//     city: "Hyderabad",
//     bhk: "IRA Ripples",
//     size: "600-1200 sq. yards",
//     luxury: "Premium",
//     image: "/images/Township/green.jpg",
//   },
//   {
//     slug: "aerocity",
//     name: "Aerocity",
//     location: "Shamshabad, Hyderabad",
//     city: "Hyderabad",
//     bhk: " Residential & Commercial",
//     size: "267 sq.yards Onwards",
//     luxury: "Extravagance",
//     image: "/images/Township/areocity.jpg",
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
//           src="/images/township/aero6.jpg"
//           alt="Villas"
//           className="absolute inset-0 w-full h-full object-cover"
//         />
//         <div className="absolute inset-0 bg-black/20" />

//         <div className="absolute top-24 left-4 md:left-8 max-w-md backdrop-blur-md bg-black/50 text-white p-6 md:p-8 rounded-xl">
//           <h1 className="text-3xl font-serif mb-4">TOWNSHIPS</h1>
//           <p className="text-sm text-gray-200">
//             All townships of IRA Realty are passionately built with our culture of uncompromising quality and perfected with care.
//           </p>
//         </div>

//         {/* INFO STRIP */}
//         <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-[90%] md:w-[85%] bg-white rounded-xl shadow-xl">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-6 px-6 md:px-10 text-center">
//             <div className="flex justify-center gap-4 items-center">
//               <img src="/images/icon1.jpg" className="w-10" />
//               <p className="font-medium">Pan-India</p>
//             </div>
//             <div className="flex justify-center gap-4 items-center">
//               <img src="/images/icon2.jpg" className="w-10" />
//               <p className="font-medium">
//                 267 & above sq.yards Villas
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
//                     href={`/townships/${p.slug}`}
//                     className="bg-[#2f2b7c] text-white px-6 py-3 rounded-md text-center text-sm"
//                   >
//                     View Project Details
//                   </Link>

                  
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

import { useState, useEffect } from "react";
import Link from "next/link";
import { MapPin, Building2 } from "lucide-react";

export default function TownshipsPage() {
  const [data, setData] = useState<any>(null);
  const [cityFilter, setCityFilter] = useState("Hyderabad");

  useEffect(() => {
    fetch(
      "https://irarealty.in/cms/api/Project/getCategoryDetail/townships"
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

  /* ================= FILTER LOGIC ================= */

  const filteredProjects =
    section_card?.filter((p: any) => {
      if (cityFilter === "Hyderabad") {
        return (
          p.slug === "ira-ripples" ||
          p.slug === "aerocity"
        );
      }

      if (cityFilter === "Bangalore") {
        return p.location?.toLowerCase().includes("bengaluru");
      }

      if (cityFilter === "Kalaburagi (Gulbarga)") {
        return p.location
          ?.toLowerCase()
          .includes("kalaburagi");
      }

      return false;
    }) || [];

  return (
    <main className="bg-white">
      {/* ================= HERO ================= */}
      <section className="relative h-[90vh]">
        <img
          src={bg_image}
          alt="Townships"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20" />

        <div className="absolute top-24 left-4 md:left-8 max-w-md backdrop-blur-md bg-black/50 text-white p-6 md:p-8 rounded-xl">
          <h1 className="text-3xl font-serif mb-4">
            TOWNSHIPS
          </h1>
          <p className="text-sm text-gray-200">
            {description}
          </p>
        </div>

        {/* INFO STRIP */}
        <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-[90%] md:w-[85%] bg-white rounded-xl shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-6 px-6 md:px-10 text-center">
            <div className="flex justify-center gap-4 items-center">
              <img
                src="/images/icon1.jpg"
                className="w-10"
              />
              <p className="font-medium">
                Pan-India
              </p>
            </div>
            <div className="flex justify-center gap-4 items-center">
              <img
                src="/images/icon2.jpg"
                className="w-10"
              />
              <p className="font-medium">
                267 & above sq.yards Villas
              </p>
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
            PROJECTS IN{" "}
            {cityFilter.toUpperCase()}
          </h2>

          <select
            value={cityFilter}
            onChange={(e) =>
              setCityFilter(e.target.value)
            }
            className="border rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2f2b7c]"
          >
            <option value="Hyderabad">
              Hyderabad
            </option>
            <option value="Bangalore">
              Bangalore
            </option>
            <option value="Kalaburagi (Gulbarga)">
              Kalaburagi (Gulbarga)
            </option>
          </select>
        </div>

        {/* PROJECT CARDS */}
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
                  {p.status || "Ongoing"}
                </span>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-semibold mb-4">
                  {p.title}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 text-sm text-gray-700">
                  <p className="flex items-center gap-2">
                    <MapPin
                      size={16}
                      className="text-orange-400"
                    />
                    {p.location}
                  </p>

                  <p className="flex items-center gap-2">
                    <Building2
                      size={16}
                      className="text-orange-400"
                    />
                    {p.feature}
                  </p>

                  <p>
                    <span className="font-medium">
                      Unit Size :
                    </span>{" "}
                    {p.unit_size}
                  </p>

                  <p>
                    <span className="font-medium">
                      Luxury Level :
                    </span>{" "}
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
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
