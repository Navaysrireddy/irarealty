// "use client";

// import { useState, useEffect } from "react";

// /* ---------- AMENITY ITEM ---------- */
// function AmenityItem({ icon, text }: { icon: string; text: string }) {
//   return (
//     <div className="flex items-start gap-4 text-[15px] text-[#3f3f3f]">
//       <img src={icon} alt={text} className="w-5 h-5 mt-1 object-contain" />
//       <span>{text}</span>
//     </div>
//   );
// }

// /* ---------- LIVE PROGRESS IMAGES ---------- */
// const progressImages = [
//   "/images/M3/download.jpg",
//   "/images/M3/progress1.jpeg",
//   "/images/M3/progress3.jpeg",
//   "/images/M3/progress4.jpeg",
  
// ];

// export default function ApartmentDetailPage() {
//   /* ---------- HERO SLIDER ---------- */
//   const slides = [
//     "/images/slide1.jpg",
//     "/images/slide2.jpg",
//     "/images/M3/slide3.jpg",
//     "/images/M3/slide4.jpg",
    
//   ];

//   const slideCaptions = [
//     "Kollur, Hyderabad | 2.5 BHK Apartments",
//     "Kollur, Hyderabad | 2.5 BHK Apartments",
//     "Kollur, Hyderabad | 2.5 BHK Apartments.",
//     "Kollur, Hyderabad | 2.5 BHK Apartments",
//   ];

//   /* ---------- STATES ---------- */
//   const [current, setCurrent] = useState(0);
//   const [currentProgress, setCurrentProgress] = useState(0);

//   const [active, setActive] = useState<"property" | "site" | "location">(
//     "property"
//   );

//   const [activeAmenity, setActiveAmenity] = useState<
//     "indoor" | "outdoor" | "clubhouse"
//   >("indoor");

//   /* ---------- HERO AUTO SLIDE ---------- */
//   useEffect(() => {
//     const id = setInterval(() => {
//       setCurrent((prev) => (prev + 1) % slides.length);
//     }, 3000);
//     return () => clearInterval(id);
//   }, [slides.length]);


//   function HighlightItem({
//   icon,
//   title,
//   value,
// }: {
//   icon: string;
//   title: string;
//   value: string;
// }) {
//   return (
//     <div className="flex flex-col items-center text-center">
//       <img
//         src={icon}
//         className="w-20 h-20 object-contain mb-5 mix-blend-multiply"
//         alt={title}
//       />
//       <p className="text-sm text-gray-500 mb-1">{title}</p>
//       <p className="text-sm font-medium text-[#8b6b2e]">{value}</p>
//     </div>
//   );
// }


//   return (
//     <main className="bg-white">
//       {/* ================= HERO ================= */}
//       <section className="relative h-screen overflow-hidden">
//         {slides.map((img, i) => (
//           <img
//             key={i}
//             src={img}
//             alt={`slide-${i}`}
//             className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
//               current === i ? "opacity-100" : "opacity-0"
//             }`}
//           />
//         ))}

//         {(current === 0 || current === 1) && (
//           <div className="absolute inset-0 bg-black/20" />
//         )}

//         {current === 0 && (
//           <div className="absolute top-24 left-6 md:left-12 max-w-xl backdrop-blur-md bg-black/50 text-white p-8 rounded-xl">
//             <h1 className="text-3xl font-serif mb-4">M3</h1>
//             <p className="text-sm mb-4">
//               Apartments @ Kollur, Hyderabad
//             </p>
//             <p className="text-sm leading-7 text-gray-200 mb-6">
//               Making, Moments, and Memorable. Standing tall on a green,
//               landscaped layout, the complex is an invitation to a fresh and
//               healthy life.
//             </p>
//           </div>
//         )}

//         <div className="absolute bottom-0 left-0 w-full flex h-[52px]">
//           <div className="bg-[#FFC107] w-[55%] min-w-[260px] flex items-center justify-center gap-4 text-sm font-medium">
//             ← {current + 1} / {slides.length} →
//           </div>
//           <div className="flex-1 bg-white px-8 flex items-center text-sm text-gray-700">
//             {slideCaptions[current]}
//           </div>
//         </div>
//       </section>

//       {/* ================= PROJECT HIGHLIGHTS (TEXT) ================= */}
//       <section className="w-[92%] md:w-[85%] mx-auto py-24 text-center">
//         <h2 className="text-4xl md:text-5xl font-serif text-[#2f2b7c] tracking-wide mb-6">
//           PROJECT HIGHLIGHTS
//         </h2>

//         <p className="text-sm font-medium text-gray-800 mb-6">
//           RERA NO: PP01100004834
//         </p>

//         <div className="flex justify-center mb-8">
//           <span className="bg-[#FFC107] text-white px-10 py-3 rounded-lg text-sm font-semibold">
//             ₹56L Onwards
//           </span>
//         </div>

//         <p className="max-w-4xl mx-auto text-gray-600 text-sm leading-7">
//           The apartments provide 2 extra bed spaces so that you get more than you
//           expected even within the designated area. Your ideal home is not just
//           4 walls and a roof. Your home should understand you! Laughter, love,
//           and companionship are nurtured in an IRA M3 home!
//         </p>
//       </section>

//       {/* ================= PROJECT HIGHLIGHTS GRID ================= */}
//       <section className="py-20 bg-white">
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-y-20 gap-x-10">
//           <HighlightItem
//             icon="/images/ira-nilay/projecthighlights/large-icon1.jpg"
//             title="Project area"
//             value="7 Acres"
//           />
//           <HighlightItem
//             icon="/images/ira-nilay/projecthighlights/large-icon2.jpg"
//             title="Number of Flats"
//             value="425"
//           />
//           <HighlightItem
//             icon="/images/ira-nilay/projecthighlights/large-icon3.jpg"
//             title="Apartment size"
//             value="1,555 – 1,855 sq.ft"
//           />
//           <HighlightItem
//             icon="/images/ira-nilay/projecthighlights/large-icon4.jpg"
//             title="Parking"
//             value="Single level"
//           />
//           <HighlightItem
//             icon="/images/ira-nilay/projecthighlights/large-icon5.jpg"
//             title="Apartments"
//             value="3 BHK"
//           />
//           <HighlightItem
//             icon="/images/ira-nilay/projecthighlights/large-icon6.jpg"
//             title="Towers"
//             value="6 Towers, G+5"
//           />
//           <HighlightItem
//             icon="/images/ira-nilay/projecthighlights/large-icon7.jpg"
//             title="Clubhouse"
//             value="23,000 sq.ft"
//           />
//           <HighlightItem
//             icon="/images/ira-nilay/projecthighlights/large-icon8.jpg"
//             title="Approved by"
//             value="RERA"
//           />
//         </div>
//       </section>

//       {/* ================= PLANS ================= */}
//       <section className="py-20 bg-white">
//   <div className="max-w-7xl mx-auto px-6">
//     <h2 className="text-center text-4xl font-serif text-[#2E3192] mb-12">
//       PLANS
//     </h2>

//     <div className="grid md:grid-cols-[240px_1fr] gap-10 items-start">

//       {/* LEFT SIDEBAR (STICKY) */}
//       <div className="sticky top-24">
//         <div className="bg-[#FDE2D6] rounded-xl h-[500px] flex flex-col">

//           {[
//             ["property", "Property", "/images/m3/plan-property-icon.png"],
//             ["site", "Site Plan", "/images/m3/plan-siteplan-icon.png"],
//             ["location", "Location", "/images/m3/plan-location-icon.png"],
//           ].map(([key, label, icon]) => (
//             <div
//               key={key}
//               onClick={() => setActive(key)}
//               className={`flex-1 flex flex-col items-center justify-center gap-3 cursor-pointer transition ${
//                 active === key
//                   ? "bg-[#FAD1C1] text-[#D25A2B]"
//                   : "text-gray-600"
//               }`}
//             >
//               <img
//                 src={icon}
//                 alt={label}
//                 className="w-9 h-9 object-contain"
//               />
//               <p className="text-sm">{label}</p>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* RIGHT IMAGE (VERTICAL SCROLL) */}
//       <div className="relative h-[500px] overflow-y-auto rounded-xl border">
//         <img
//           src={
//             active === "property"
//               ? "/images/M3/ira-m3-property.png"
//               : active === "site"
//               ? "/images/M3/sitemap-ira-m3.png"
//               : "/images/M3/ira-m3location map.png"
//           }
//           alt="IRA M3 Plan"
//           className="w-full object-contain"
//         />
//       </div>

//     </div>
//   </div>
// </section>


//       {/* ================= ELEVATE ================= */}
//       <section className="w-[92%] md:w-[85%] mx-auto py-24 grid md:grid-cols-2 gap-16 items-center">
//         <div>
//           <h2 className="text-4xl font-serif text-[#2f2b7c] mb-6">
//             MAKING MOMENTS <br /> MEMORABLE!
//           </h2>

//           <p className="text-sm text-gray-600 mb-6 leading-7 max-w-xl">
//             Open your mind to the beauty of IRA M3, a magnificent gated community
//             of 3 towers that offers you a unique 2.5 BHK concept where you get a
//             cozy extra room that could double up for a study space.
//           </p>

//           <a
//             href="https://irarealty.in/cms/assets/uploads/3571a76d5f52266fe7955b7d888b96b2.pdf"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="bg-[#2f2b7c] text-white px-6 py-3 rounded-md text-sm inline-block mr-4"
//           >
//             Download Brochure
//           </a>

//           <a
//             href="https://irarealty.in/cms/assets/uploads/97393d5c06b21479b14ab2431cdd3baf.pdf"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="bg-[#2f2b7c] text-white px-6 py-3 rounded-md text-sm inline-block"
//           >
//             Download Master Plan
//           </a>
//         </div>

//         <div className="relative flex justify-center">
//           <div
//             className="absolute w-[500px] h-[350px] -bottom-12 bg-no-repeat bg-contain bg-center"
//             style={{
//               backgroundImage: "url('/images/ira-nilay/download.jpg')",
//             }}
//           />
//           <img
//             src="/images/M3/memoriable.jpg"
//             className="relative z-10 w-[480px] rounded-xl shadow-lg"
//             alt="Elevate"
//           />
//         </div>
//       </section>

//       {/* ================= AMENITIES ================= */}
//       <section className="w-[92%] md:w-[85%] mx-auto py-28">
//         <h2 className="text-4xl font-serif text-[#2f2b7c] text-center mb-20">
//           AMENITIES
//         </h2>

//         <div className="grid md:grid-cols-[260px_1fr] overflow-hidden">
//           <div className="flex flex-col items-center gap-10 py-14">
//             {["indoor", "outdoor", "clubhouse"].map((t) => (
//               <button
//                 key={t}
//                 onClick={() => setActiveAmenity(t as any)}
//                 className={`text-lg ${
//                   activeAmenity === t
//                     ? "text-[#2f2b7c] font-semibold"
//                     : "text-gray-400"
//                 }`}
//               >
//                 {t.toUpperCase()}
//               </button>
//             ))}
//           </div>

//           <div className="bg-[#FFF3EC] px-16 py-20 grid sm:grid-cols-2 lg:grid-cols-3 gap-14">
//             {activeAmenity === "indoor" && (
//               <>
//                 <AmenityItem
//                   icon="/images/ira-nilay/amenities/IraAspiration-swimmingpool-icon.png"
//                   text="Swimming Pool with kids pool"
//                 />
//                 <AmenityItem
//                   icon="/images/ira-nilay/amenities/table-teniss.jpeg"
//                   text="Table Tennis"
//                 />
//                 <AmenityItem
//                   icon="/images/ira-nilay/amenities/IraAspiration-communityhall-icon.png"
//                   text="Carrom & Chess"
//                 />
//                 <AmenityItem
//                   icon="/images/ira-nilay/amenities/IraAspiration-badminton-icon.png"
//                   text="Badminton Court"
//                 />
//               </>
//             )}

//             {activeAmenity === "outdoor" && (
//               <>
//                 <AmenityItem
//                   icon="/images/ira-nilay/amenities/iraAspiration-multipurpose-icon.png"
//                   text="Cycling Track"
//                 />
//                 <AmenityItem
//                   icon="/images/ira-nilay/amenities/noun-yoga.png"
//                   text="Yoga Lawn"
//                 />
//                 <AmenityItem
//                   icon="/images/ira-nilay/amenities/noun-cafeteria.png"
//                   text="Kiosk"
//                 />
//                 <AmenityItem
//                   icon="/images/ira-nilay/amenities/noun-fountain.png"
//                   text="Sculpture Garden"
//                 />
//                 <AmenityItem
//                   icon="/images/ira-nilay/amenities/iraAspiration-amphitheatre-icon.png"
//                   text="Mini Amphitheater"
//                 />
//                 <AmenityItem
//                   icon="/images/ira-nilay/amenities/noun-gazebo.png"
//                   text="Outdoor Dining"
//                 />
//                 <AmenityItem
//                   icon="/images/ira-nilay/amenities/iraAspiration-basketball-icon.png"
//                   text="Children’s Play Area"
//                 />
//               </>
//             )}

//             {activeAmenity === "clubhouse" && (
//               <>
//                 <AmenityItem
//                   icon="/images/ira-nilay/amenities/iraAspiration-gym-icon.png"
//                   text="Gym"
//                 />
//                 <AmenityItem
//                   icon="/images/ira-nilay/amenities/iraAspiration-library-icon.png"
//                   text="Library"
//                 />
//                 <AmenityItem
//                   icon="/images/ira-nilay/amenities/iraAspiration-spa-icon.png"
//                   text="Spa / Salon"
//                 />
//                 <AmenityItem
//                   icon="/images/ira-nilay/amenities/noun-cafeteria.png"
//                   text="Coffee Shop"
//                 />
//                 <AmenityItem
//                   icon="/images/ira-nilay/amenities/iraAspiration-swimmingpool-icon.png"
//                   text="2 Swimming Pools with Tropical Landscapes"
//                 />
//               </>
//             )}
//           </div>
//         </div>
//       </section>

//       {/* ================= SPECIFICATIONS ================= */}
//       <section className="w-[92%] md:w-[85%] mx-auto py-28">
//   <h2 className="text-4xl font-serif text-[#2f2b7c] text-center mb-20">
//     SPECIFICATIONS
//   </h2>

//   <div className="grid md:grid-cols-3 gap-x-20 gap-y-24">
//     {[
//       {
//         title: "FLOORING",
//         icon: "/images/ira-nilay/specifications/iraAspiration-specifications-icon1.png",
//         desc:
//           "Car Parking: VDF Flooring. 600 X 600 GVT Tiles of Varmora, Qutone or equivalent in Drawing, Dining, Living, Bedrooms and Kitchen. Combination of Tiles in Lobby areas, Corridor and Lift Walls, Granite in Staircase.",
//       },
//       {
//         title: "KITCHEN",
//         icon: "/images/ira-nilay/specifications/iraAspiration-specifications-icon2.png",
//         desc:
//           "Provision for Designer Modular Kitchen. Electrical points to suit the electrical appliances needed in the kitchen. Provision for municipal and domestic water. Provision for water purifier, exhaust fan, hob and chimney.",
//       },
//       {
//         title: "TOILETS",
//         icon: "/images/ira-nilay/specifications/iraAspiration-specifications-icon3.png",
//         desc:
//           "300 X 300 Anti-skid Ceramic Flooring tiles & 450 X 300 Ceramic tiles for dadoing. Wall Mounted EWC and Washbasin. Single Lever Diverter with shower and CP fittings of Jaquar/Hindware or equivalent.",
//       },
//       {
//         title: "DOORS",
//         icon: "/images/ira-nilay/specifications/iraAspiration-specifications-icon4.png",
//         desc:
//           "Main door with seasoned hardwood frame finished with designer veneer shutter. Internal doors with hardwood frames and flush shutters finished in PU paint.",
//       },
//       {
//         title: "PAINTS",
//         icon: "/images/ira-nilay/specifications/iraAspiration-specifications-icon5.png",
//         desc:
//           "Internal walls with two coats of smooth lappam and premium emulsion paint. Exterior with textured paint and acrylic-based paint.",
//       },
//       {
//         title: "ELECTRICAL",
//         icon: "/images/ira-nilay/specifications/iraAspiration-specifications-icon6.png",
//         desc:
//           "Concealed copper wiring in PVC conduits with adequate electrical points. Power points for refrigerator, cooking range, chimney and water purifier.",
//       },
//       {
//         title: "TELECOM / INTERNET",
//         icon: "/images/ira-nilay/specifications/iraAspiration-specifications-icon7.png",
//         desc:
//           "Provision for telephone points in living and master bedroom. Internet and cable TV provision in living and master bedroom.",
//       },
//       {
//         title: "FIRE SAFETY",
//         icon: "/images/ira-nilay/specifications/iraAspiration-specifications-icon10.png",
//         desc:
//           "Comprehensive fire safety systems as per fire department norms with planned detection, suppression and evacuation measures.",
//       },
//       {
//         title: "WTP & STP",
//         icon: "/images/ira-nilay/specifications/iraAspiration-specifications-icon11.png",
//         desc:
//           "Sewage Treatment Plant with treated water used for landscaping and flushing. Underground sump and overhead tanks with hydro-pneumatic system.",
//       },
//       {
//         title: "GENERATOR",
//         icon: "/images/ira-nilay/specifications/iraAspiration-specifications-icon12.png",
//         desc:
//           "100% DG power backup for common areas and individual flats including essential loads like ACs and geysers.",
//       },
//     ].map((item, i) => (
//       <div key={i} className="text-center">
//         <div className="flex items-center justify-center mb-6">
//           <img
//             src={item.icon}
//             alt={item.title}
//             className="w-20 h-20 object-contain mix-blend-multiply"
//           />
//         </div>

//         <h4 className="text-sm font-semibold tracking-wide mb-3">
//           {item.title}
//         </h4>

//         <p className="text-sm text-gray-600 leading-7">
//           {item.desc}
//         </p>
//       </div>
//     ))}
//   </div>
// </section>
//       {/* ================= LIVE PROGRESS ================= */}
//       <section className="bg-[#FBF3EE] py-16">
//   <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

//     {/* LEFT CONTENT */}
//     <div>
//       <h2 className="text-4xl font-serif text-[#2E3192] mb-8">
//         VIEW IRA M3 LIVE <br /> PROGRESS
//       </h2>

//       <div className="flex gap-8 mb-6 text-sm">
//         <span className="flex items-center gap-2">
//           <span className="w-2 h-2 rounded-full bg-[#F6B500]" /> Plan
//         </span>
//         <span className="flex items-center gap-2">
//           <span className="w-2 h-2 rounded-full bg-[#2FAE63]" /> Finished
//         </span>
//       </div>

//       {[
//         ["Structures", "94%", "35%", "2021"],
//         ["Finishes", "88%", "15%", ""],
//         ["Amenities", "87%", "25%", ""],
//       ].map(([label, plan, done, year], i) => (
//         <div key={i} className="mb-6">
//           <div className="flex justify-between mb-1">
//             <p className="font-medium">{label}</p>
//             <div className="flex gap-6 text-sm">
//               <span className="text-[#F6B500]">● {plan}</span>
//               <span className="text-[#2FAE63]">● {done}</span>
//             </div>
//           </div>

//           <div className="w-full h-3 bg-white rounded-full overflow-hidden">
//             <div className="h-full bg-[#F6B500]" style={{ width: plan }}>
//               <div className="h-full bg-[#2FAE63]" style={{ width: done }} />
//             </div>
//           </div>

//           {year && (
//             <p className="text-sm text-gray-500 mt-1">{year}</p>
//           )}
//         </div>
//       ))}
//     </div>

//     {/* RIGHT IMAGE CAROUSEL */}
//     <div className="relative rounded-xl overflow-hidden shadow-lg h-[420px]">

//       <img
//         src={progressImages[currentProgress]}
//         alt="Progress"
//         className="w-full h-full object-cover transition-all duration-500"
//       />

//       {/* RIGHT ARROW */}
//       <button
//         onClick={() =>
//           setCurrentProgress(
//             (currentProgress + 1) % progressImages.length
//           )
//         }
//         className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 w-10 h-10 rounded-full flex items-center justify-center shadow"
//       >
//         ❯
//       </button>

//     </div>

//   </div>
// </section>
//     </main>
//   );
// }





"use client";

import { useEffect, useState } from "react";

export default function M3Page() {
  const [project, setProject] = useState<any>(null);
  const [activePlan, setActivePlan] = useState(0);
  const [activeAmenity, setActiveAmenity] = useState(0);
  const [progressIndex, setProgressIndex] = useState(0);


  useEffect(() => {
  if (!project?.section1?.length) return;

  const interval = setInterval(() => {
    setProgressIndex((prev) =>
      prev === project.section1.length - 1 ? 0 : prev + 1
    );
  }, 5000);

  return () => clearInterval(interval);
}, [project]);


  /* ================= FETCH API ================= */
  useEffect(() => {
    fetch(
      "https://irarealty.in/cms/api/Project/getProjectDetail/m3"
    )
      .then((res) => res.json())
      .then((data) => {
        setProject(data?.projectdetail);
      })
      .catch((err) => console.error(err));
  }, []);

  if (!project) {
    return <div className="p-20 text-center">Loading...</div>;
  }

  /* ================= SAFE IMAGE ================= */
  const getImage = (url?: string) => {
    if (!url || url === "") return null;
    if (url.startsWith("http")) return url;
    return `https://irarealty.in${url}`;
  };


  

  return (
    <main className="bg-white">

      {/* ================= HERO SECTION ================= */}
{project.section1?.length > 0 && (
  <section className="relative h-screen overflow-hidden">

    {/* Background Image */}
    <img
      src={project.section1[progressIndex]?.largeimg_url}
      alt="Project Banner"
      className="w-full h-full object-cover"
    />

    {/* Dark Overlay */}
    <div className="absolute inset-0 bg-black/20" />

    {/* ✅ Left Content Box — ONLY FOR FIRST SLIDE */}
    {progressIndex === 0 && (
      <div className="absolute top-24 left-6 md:left-12 max-w-xl bg-black/50 backdrop-blur-md text-white p-8 md:p-8 rounded-xl">
        <h1 className="text-3xl md:text-5xl font-serif mb-4">
          {project.section1[progressIndex]?.title}
        </h1>

        <p className="text-lg mb-4">
          {project.section1[progressIndex]?.small_description}
        </p>

        <div
          dangerouslySetInnerHTML={{
            __html: project.section1[progressIndex]?.description,
          }}
          className="text-sm leading-7 text-gray-200 md:text-base mb-6"
        />
      </div>
    )}

    {/* Bottom Navigation Bar */}
    <div className="absolute bottom-0 left-0 w-full flex h-[52px]">

      {/* Yellow Counter */}
      <div className="bg-[#FFC107] w-[55%] min-w-[260px] flex items-center justify-center gap-4 text-sm font-medium">

        <button
          onClick={() =>
            setProgressIndex(
              progressIndex === 0
                ? project.section1.length - 1
                : progressIndex - 1
            )
          }
        >
          ←
        </button>

        <span>
          {progressIndex + 1} / {project.section1.length}
        </span>

        <button
          onClick={() =>
            setProgressIndex(
              progressIndex === project.section1.length - 1
                ? 0
                : progressIndex + 1
            )
          }
        >
          →
        </button>
      </div>

      {/* White Location Bar */}
      <div className="flex-1 bg-white px-8 flex items-center text-sm text-gray-700">
        {project.section1[progressIndex]?.small_description}
      </div>

    </div>

  </section>
)}


      {/* ================= PROJECT HIGHLIGHTS ================= */}
      {project.section2 && (
        <section className="w-[92%] md:w-[85%] mx-auto py-20 text-center">
          <h2 className="text-4xl font-serif text-[#2f2b7c] mb-6">
            {project.section2.title}
          </h2>

          <p className="mb-4">
            RERA NO: {project.section2.rera_no}
          </p>

          <div className="flex justify-center mb-6">
            <span className="bg-[#FFC107] text-white px-8 py-3 rounded-lg text-sm font-semibold">
              {project.section2.price}
            </span>
          </div>

          <p
            dangerouslySetInnerHTML={{
              __html: project.section2.description,
            }}
            className="max-w-4xl mx-auto text-gray-600 text-sm leading-7 mb-16"
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-16">
            {project.section2.section_card?.map((item: any, i: number) => (
              <div key={i} className="text-center">
                {getImage(item.icon_url) && (
                  <img
                    src={getImage(item.icon_url)!}
                    className="w-20 h-20 mx-auto mb-4 object-contain mix-blend-multiply"
                    alt={item.title}
                  />
                )}
                <p className="text-sm text-gray-500">{item.title}</p>
                <p className="text-sm font-semibold text-[#8b6b2e]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      
{/* ================= PLANS ================= */}
{project.section3?.section_card?.length > 0 && (
  <section className="py-16 md:py-20 bg-white">
    <div className="w-[92%] md:w-[85%] mx-auto max-w-7xl px-4 md:px-6">
      <h2 className="text-center text-3xl md:text-4xl font-serif text-[#2E3192] mb-10 md:mb-12">
        {project.section3.title}
      </h2>

      <div className="grid md:grid-cols-[240px_1fr] gap-6 md:gap-10 items-start">

        {/* LEFT SIDEBAR */}
        <div className="sticky top-24">
          <div className="bg-[#FDE2D6] rounded-xl h-auto md:h-[500px] flex md:flex-col overflow-hidden">

            {project.section3.section_card.map((plan: any, i: number) => (
              <div
                key={i}
                onClick={() => setActivePlan(i)}
                className={`flex-1 flex flex-col items-center justify-center gap-3 p-4 md:p-0 cursor-pointer transition ${
                  activePlan === i
                    ? "bg-[#FAD1C1] text-[#D25A2B]"
                    : "text-gray-600"
                }`}
              >
                {plan.tab_icon && (
                  <img
                    src={plan.tab_icon}
                    alt={plan.tab_title}
                    className="w-8 h-8 md:w-9 md:h-9 object-contain"
                  />
                )}

                <p className="text-xs md:text-sm text-center">
                  {plan.tab_title}
                </p>
              </div>
            ))}

          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative h-[300px] md:h-[500px] overflow-y-auto rounded-xl">
          {project.section3.section_card[activePlan]?.tab_iframe_url ? (
            <img
              src={project.section3.section_card[activePlan].tab_iframe_url}
              alt="IRA M3 Plan"
              className="w-full object-contain"
            />
          ) : (
            <div className="flex items-center justify-center h-full text-gray-400 text-sm">
              Plan Image Not Available
            </div>
          )}
        </div>

      </div>
    </div>
  </section>
)}

{/* {===========================elevate==========} */}

{project.section4 && (
  <section className="w-[92%] md:w-[85%] mx-auto py-24 grid md:grid-cols-2 gap-16 items-center">

    {/* LEFT SIDE */}
    <div className="max-w-xl">

      <h2 className="
        font-serif
        text-3xl md:text-5xl
        leading-tight
        tracking-wide
        text-[#2f2b7c]
        uppercase
        mb-6
      ">
        {project.section4?.title}
      </h2>

      <div
        dangerouslySetInnerHTML={{
          __html: project.section4?.description,
        }}
        className="text-gray-600 text-base leading-7 mb-8"
      />

      {/* BUTTONS */}
      <div className="flex flex-wrap gap-4">

        {project.section4?.masterplan_url && (
          <a
            href={project.section4.masterplan_url}
            target="_blank"
            className="bg-[#2f2b7c] text-white px-6 py-3 rounded-md text-sm flex items-center gap-2 hover:bg-[#26226a] transition"
          >
            ⬇ Download Master Plan
          </a>
        )}

        {project.section4?.redirect_url && (
          <a
            href={project.section4.redirect_url}
            target="_blank"
            className="bg-[#2f2b7c] text-white px-6 py-3 rounded-md text-sm flex items-center gap-2 hover:bg-[#26226a] transition"
          >
            ⬇ Download Brochure
          </a>
        )}

      </div>
    </div>

    {/* RIGHT SIDE WITH BACKGROUND SHAPE */}
    <div className="relative flex justify-center items-center">

      {/* Beige Background Shape */}
      <div
        className="
          absolute
          w-[340px] md:w-[550px]
          h-[300px] md:h-[450px]
          bg-no-repeat
          bg-contain
          bg-center
          bg-[url('https://irarealty.in/static/media/Welcome-To-Ira-background.3618cfed43a0d9e365dd.jpg')]
        "
      />

      {/* Main Image */}
      <img
        src={
          project.section4?.image_url?.startsWith("http")
            ? project.section4.image_url
            : `https://irarealty.in${project.section4?.image_url}`
        }
        alt="Project"
        className="relative z-10 w-full md:w-[480px] rounded-2xl shadow-xl"
      />

    </div>

  </section>
)}



      {/* ================= AMENITIES ================= */}
      {project.section5?.section_card?.category?.length > 0 && (
        <section className="py-20">
          <div className="w-[92%] md:w-[85%] mx-auto">
            <h2 className="text-4xl font-serif text-[#2f2b7c] text-center mb-16">
              {project.section5.title}
            </h2>

            <div className="grid md:grid-cols-[260px_1fr] gap-10">
              <div className="bg-white rounded-lg flex flex-col items-center py-12 gap-8">
                {project.section5.section_card.category.map(
                  (cat: any, i: number) => (
                    <button
                      key={i}
                      onClick={() => setActiveAmenity(i)}
                      className={`text-lg ${
                        activeAmenity === i
                          ? "text-[#2f2b7c] font-semibold"
                          : "text-gray-400"
                      }`}
                    >
                      {cat.title}
                    </button>
                  )
                )}
              </div>

              <div className="bg-[#FFF3EC] p-16 rounded-lg grid sm:grid-cols-2 lg:grid-cols-3 gap-12">
                {project.section5.section_card.category[
                  activeAmenity
                ]?.amenities?.map((item: any, i: number) => (
                  <div key={i} className="flex items-start gap-3">
                    {getImage(item.icon_url) && (
                      <img
                        src={getImage(item.icon_url)!}
                        className="w-5 h-5"
                        alt="amenity"
                      />
                    )}
                    <span className="text-sm">{item.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ================= SPECIFICATIONS ================= */}
      {project.section6?.section_card?.length > 0 && (
        <section className="py-20">
          <div className="w-[92%] md:w-[85%] mx-auto">
            <h2 className="text-4xl font-serif text-[#2f2b7c] text-center mb-16">
              {project.section6.title}
            </h2>

            <div className="grid md:grid-cols-3 gap-16">
              {project.section6.section_card.map(
                (item: any, i: number) => (
                  <div key={i} className="text-center">
                    {getImage(item.icon_url) && (
                      <img
                        src={getImage(item.icon_url)!}
                        className="w-20 h-20 mx-auto mb-6 object-contain mix-blend-multiply"
                        alt="spec"
                      />
                    )}

                    <h4 className="font-semibold mb-4">
                      {item.title}
                    </h4>

                    <p
                      dangerouslySetInnerHTML={{
                        __html: item.description,
                      }}
                      className="text-sm text-gray-600 leading-7"
                    />
                  </div>
                )
              )}
            </div>
          </div>
        </section>
      )}

     
{project?.section7 && (
  <section className="py-16 md:py-20">
    <div className="max-w-6xl mx-auto px-6">
      <div className="bg-[#FBF3EE] rounded-3xl px-8 md:px-12 py-12 md:py-16">

        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">

          {/* LEFT SIDE */}
          <div>
            <h2 className="text-3xl md:text-4xl font-serif text-[#2f2b7c] mb-8 md:mb-10">
              {project.section7.title}
            </h2>

            {/* Legend */}
            <div className="flex items-center gap-6 mb-8 text-sm">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-[#F6B500] rounded-full"></span>
                Plan
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-green-600 rounded-full"></span>
                Finished
              </div>
            </div>

            {/* Progress Items */}
            {[
              {
                title: "Structures",
                plan: project.section7.str_plan,
                finished: project.section7.str_finished,
              },
              {
                title: "Finishes",
                plan: project.section7.fini_plan,
                finished: project.section7.fini_finished,
              },
              {
                title: "Amenities",
                plan: project.section7.ame_plan,
                finished: project.section7.ame_finished,
              },
            ].map((item, i) => (
              <div key={i} className="mb-8">

                <div className="flex justify-between mb-2">
                  <p className="font-medium">{item.title}</p>

                  <div className="flex gap-4 text-sm">
                    <span className="text-[#F6B500] font-medium">
                      {item.plan ?? 0}%
                    </span>
                    <span className="text-green-600 font-medium">
                      {item.finished ?? 0}%
                    </span>
                  </div>
                </div>

                {/* Progress Bar Background */}
                <div className="w-full h-3 bg-white rounded-full overflow-hidden relative">

                  {/* Plan (Yellow) */}
                  <div
                    className="h-full bg-[#F6B500] absolute left-0 top-0 transition-all duration-700"
                    style={{ width: `${item.plan ?? 0}%` }}
                  />

                  {/* Finished (Green) */}
                  <div
                    className="h-full bg-green-600 absolute left-0 top-0 transition-all duration-700"
                    style={{ width: `${item.finished ?? 0}%` }}
                  />
                </div>

              </div>
            ))}
          </div>

          {/* RIGHT SIDE - IMAGE CAROUSEL */}
          <div className="relative h-[280px] md:h-[420px] rounded-2xl overflow-hidden shadow-lg bg-white">

            {project.section7.gallery?.length > 0 ? (
              <>
                <img
                  src={project.section7.gallery[progressIndex]}
                  alt="Live Progress"
                  className="w-full h-full object-cover transition-all duration-500"
                />

                {/* Left Arrow */}
                <button
                  onClick={() =>
                    setProgressIndex(
                      progressIndex === 0
                        ? project.section7.gallery.length - 1
                        : progressIndex - 1
                    )
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow"
                >
                  ◀
                </button>

                {/* Right Arrow */}
                <button
                  onClick={() =>
                    setProgressIndex(
                      progressIndex === project.section7.gallery.length - 1
                        ? 0
                        : progressIndex + 1
                    )
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow"
                >
                  ▶
                </button>
              </>
            ) : (
              <div className="flex items-center justify-center h-full text-gray-400">
                Progress Image Not Available
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  </section>
)}
    </main>
  );
}