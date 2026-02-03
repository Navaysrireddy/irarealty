// import Link from "next/link";

// export default function ApartmentsPage() {
//   return (
//     <main className="bg-white">
//       {/* HERO SECTION */}
//       <section className="relative h-[90vh]">
//         {/* Background Image */}
//         <img
//           src="https://irarealty.in/cms/assets/uploads/category/apartments-slide.32ba962974e91ff7a110.jpg"
//           alt="Apartments"
//           className="absolute inset-0 w-full h-full object-cover"
//         />

//         {/* DARK OVERLAY */}
//         <div className="absolute inset-0 bg-black/20"></div>

//         {/* LEFT GLASS CARD */}
//         <div className="absolute top-24 left-8 max-w-md backdrop-blur-md bg-black/50 text-white p-8 rounded-xl shadow-lg">
//           <h1 className="text-3xl font-serif tracking-wide mb-4">
//             APARTMENTS
//           </h1>
//           <p className="text-ms leading-relaxed text-gray-200">
//             All apartments of IRA Realty are passionately built with our
//             culture of uncompromising quality and perfected with care.
//           </p>
//         </div>

//         {/* BOTTOM INFO STRIP */}
//         <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-[85%] bg-white rounded-xl shadow-xl">
//   <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-6 px-10 text-center">

//     {/* ITEM 1 */}
//     <div className="flex items-center justify-center gap-4">
//       <div className="w-14 h-14 rounded-full  flex items-center justify-center">
//         <img
//           src="/images/icon1.jpg"
//           alt="Location Icon"
//           className="w-17 h-22 object-contain"
//         />
//       </div>
//       <p className="font-medium text-gray-800">Pan-India</p>
//     </div>

//     {/* ITEM 2 */}
//     <div className="flex items-center justify-center gap-4">
//       <div className="w-14 h-14 rounded-full  flex items-center justify-center">
//         <img
//           src="/images/icon2.jpg"
//           alt="Apartment Size Icon"
//           className="w-17 h-22 object-contain"
//         />
//       </div>
//       <p className="font-medium text-gray-800">
//         1105 sft and above Apartments
//       </p>
//     </div>

//   </div>
// </div>

//       </section>

//       {/* SPACING AFTER OVERLAY CARD */}
//       <div className="h-24"></div>
//     </main>
//   );
// }

// import Link from "next/link";

// const projects = [
//   {
//     name: "IRA Nilay",
//     location: "Pocharam, East Hyderabad",
//     bhk: "3 BHK Apartment",
//     size: "1555 – 1855 sq.ft.",
//     luxury: "Luxury",
//     image:
//       "https://irarealty.in/cms/assets/uploads/projects/ira-nilay.jpg",
//   },
//   {
//     name: "MOONGLADE",
//     location: "Kokapet, Opp Exit 18 A",
//     bhk: "3BHK & 4BHK",
//     size: "1400 sft to 3950 sft",
//     luxury: "Ultra Premium Luxury",
//     image:
//       "https://irarealty.in/cms/assets/uploads/projects/moonglade.jpg",
//   },
//   {
//     name: "M3",
//     location: "Kollur, Hyderabad, Telangana",
//     bhk: "2.5 BHK Apartment",
//     size: "1105 SFT Onwards",
//     luxury: "Luxury",
//     image:
//       "https://irarealty.in/cms/assets/uploads/projects/m3_toggle.jpg",
//   },
//   {
//     name: "Miracle",
//     location: "Kollur, Hyderabad, Telangana",
//     bhk: "3 BHK Apartments in 3 Acres",
//     size: "1655 SFT Onwards",
//     luxury: "Ultra Luxury",
//     image:
//       "https://irarealty.in/cms/assets/uploads/projects/miracle.jpg",
//   },
//   {
//     name: "Aspiration",
//     location: "Kollur, Hyderabad",
//     bhk: "2 & 3 BHK Apartment",
//     size: "1295 SFT Onwards",
//     luxury: "Ultra Luxury",
//     image:
//       "https://irarealty.in/cms/assets/uploads/projects/aspiration.jpg",
//   },
// ];

// export default function ApartmentsPage() {
//   return (
//     <main className="bg-white">
//       {/* PROJECTS SECTION */}
//       <section className="max-w-7xl mx-auto px-4 py-16">
//         {/* Heading */}
//         <div className="flex items-center justify-between mb-10">
//           <h2 className="text-3xl md:text-4xl font-serif text-[#2f2b7c]">
//             PROJECTS IN HYDERABAD
//           </h2>
//           <button className="hidden md:block border border-gray-400 px-6 py-2 rounded-md text-sm">
//             Hyderabad
//           </button>
//         </div>

//         {/* Cards Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//           {projects.map((project, index) => (
//             <div
//               key={index}
//               className="bg-white rounded-xl shadow-lg overflow-hidden"
//             >
//               {/* Image */}
//               <div className="relative">
//                 <img
//                   src={project.image}
//                   alt={project.name}
//                   className="w-full h-[260px] object-cover"
//                 />
//                 <span className="absolute top-4 right-4 bg-[#2f2b7c] text-white text-xs px-4 py-1 rounded-full">
//                   Ongoing
//                 </span>
//               </div>

//               {/* Content */}
//               <div className="p-6">
//                 <h3 className="text-xl font-semibold mb-2">
//                   {project.name}
//                 </h3>

//                 <div className="text-sm text-gray-600 space-y-2">
//                   <p>📍 {project.location}</p>
//                   <p>🏢 {project.bhk}</p>
//                   <p>📐 Unit Size : {project.size}</p>
//                   <p>
//                     ✨ Luxury Level :{" "}
//                     <span className="font-medium">
//                       {project.luxury}
//                     </span>
//                   </p>
//                 </div>

//                 {/* Buttons */}
//                 <div className="flex flex-col sm:flex-row gap-4 mt-6">
//                   <Link
//                     href="#"
//                     className="bg-[#2f2b7c] text-white text-sm px-6 py-3 rounded-md text-center"
//                   >
//                     View Project Details
//                   </Link>

//                   <button className="border border-[#2f2b7c] text-[#2f2b7c] text-sm px-6 py-3 rounded-md flex items-center justify-center gap-2">
//                     Download Brochure
//                     <span>⬇</span>
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>
//     </main>
//   );
// }






'use client';

import Link from "next/link";
import { MapPin, Building2, Download } from "lucide-react";

const projects = [
  {
    slug: "ira-nilay",
    name: "IRA Nilay",
    location: "Pocharam, East Hyderabad",
    bhk: "3 BHK Apartment",
    size: "1555 – 1855 sq.ft.",
    luxury: "Luxury",
    image: "/images/ira nilay.jpg",
    brochure: "/brochures/ira-nilay.pdf",
  },
  {
    slug: "moonglade",
    name: "MOONGLADE",
    location: "Kokapet, Opp Exit 18 A",
    bhk: "3BHK & 4BHK",
    size: "1400 sft to 3950 sft",
    luxury: "Ultra Premium Luxury",
    image: "/images/moonglade.jpeg",
    brochure: "/brochures/moonglade.pdf",
  },
  {
    slug: "m3",
    name: "M3",
    location: "Kollur, Hyderabad, Telangana",
    bhk: "2.5 BHK Apartment",
    size: "1105 SFT Onwards",
    luxury: "Luxury",
    image: "/images/m3.jpg",
    brochure: "/brochures/m3.pdf",
  },
  {
    slug: "miracle",
    name: "Miracle",
    location: "Kollur, Hyderabad, Telangana",
    bhk: "3 BHK Apartments in 3 Acres",
    size: "1655 SFT Onwards",
    luxury: "Ultra Luxury",
    image: "/images/miracle.jpg",
    brochure: "/brochures/miracle.pdf",
  },
  {
    slug: "aspiration",
    name: "Aspiration",
    location: "Kollur, Hyderabad",
    bhk: "2 & 3 BHK Apartment",
    size: "1295 SFT Onwards",
    luxury: "Ultra Luxury",
    image: "/images/aspiration.jpg",
    brochure: "/brochures/aspiration.pdf",
  },
];

export default function ApartmentsPage() {
  return (
    <main className="bg-white">
      {/* ================= HERO ================= */}
      <section className="relative h-[90vh]">
        <img
          src="/images/apartment-slide.jpg"
          alt="Apartments"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20"></div>

        <div className="absolute top-24 left-4 md:left-8 max-w-md backdrop-blur-md bg-black/50 text-white p-6 md:p-8 rounded-xl">
          <h1 className="text-3xl font-serif mb-4">APARTMENTS</h1>
          <p className="text-sm text-gray-200">
            All apartments of IRA Realty are passionately built with
            uncompromising quality.
          </p>
        </div>

        <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-[90%] md:w-[85%] bg-white rounded-xl shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-6 px-6 md:px-10 text-center">
            <div className="flex justify-center gap-4 items-center">
              <img src="/images/icon1.jpg" className="w-10" />
              <p className="font-medium">Pan-India</p>
            </div>
            <div className="flex justify-center gap-4 items-center">
              <img src="/images/icon2.jpg" className="w-10" />
              <p className="font-medium">1105 sft and above Apartments</p>
            </div>
          </div>
        </div>
      </section>

      <div className="h-24"></div>

      {/* ================= PROJECTS ================= */}
      {/* PROJECTS */}
      <section className="mx-auto w-[92%] md:w-[85%] py-16">
  <h2 className="text-3xl md:text-4xl font-serif text-[#2f2b7c] mb-10">
    PROJECTS IN HYDERABAD
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
    {projects.map((p) => (
      <div
        key={p.slug}
        className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col"
      >
        {/* IMAGE */}
        <div className="relative h-[280px]">
          <img
            src={p.image}
            alt={p.name}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <span className="absolute top-4 right-4 bg-[#2f2b7c] text-white text-xs px-4 py-1 rounded-full">
            Ongoing
          </span>
        </div>

        {/* CONTENT */}
        <div className="p-6 flex flex-col flex-1">
          {/* TITLE */}
          <h3 className="text-xl font-semibold mb-4">
            {p.name}
          </h3>

          {/* DETAILS GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 text-sm text-gray-700">
            <p className="flex items-center gap-2">
              <MapPin size={16} className="text-orange-400" />
              {p.location}
            </p>

            <p className="flex items-center gap-2">
              <Building2 size={16} className="text-orange-400" />
              {p.bhk}
            </p>

            <p>
              <span className="font-medium">Unit Size :</span>{" "}
              {p.size}
            </p>

            <p>
              <span className="font-medium">Luxury Level :</span>{" "}
              {p.luxury}
            </p>
          </div>

          {/* BUTTONS – FIXED BOTTOM */}
          <div className="mt-auto pt-6 flex flex-col sm:flex-row gap-4">
            <Link
              href={`/apartments/${p.slug}`}
              className="bg-[#2f2b7c] text-white px-6 py-3 rounded-md text-center text-sm"
            >
              View Project Details
            </Link>

            <a
              href={p.brochure}
              target="_blank"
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
