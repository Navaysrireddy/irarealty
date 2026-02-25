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
//   "/images/Township/progress1.jpeg",
//   "/images/Township/progress2.jpeg",
//   "/images/Township/progress3.jpg",
//   "/images/Township/progress4.jpg",
  
// ];

// export default function ApartmentDetailPage() {
//   /* ---------- HERO SLIDER ---------- */
//   const slides = [
//     "/images/Township/slide1.jpg",
//     "/images/Township/slide2.jpg",
//     "/images/Township/slide3.jpg",
//     "/images/Township/slide4.jpg",
//     "/images/Township/slide5.jpg",
    
//   ];

//   const slideCaptions = [
//     "Shamshabad, Hyderabad | Affordable Luxury",
//     "Shamshabad, Hyderabad | Affordable Luxury",
//     "Shamshabad, Hyderabad | Affordable Luxury",
//     "Shamshabad, Hyderabad | Affordable Luxury",
//     "Shamshabad, Hyderabad | Affordable Luxury",
//   ];

//   /* ---------- STATES ---------- */
//   const [current, setCurrent] = useState(0);
// const [currentImage, setCurrentImage] = useState(0);
// const prevImage = () => {
//   setCurrentImage((prev) =>
//     prev === 0 ? progressImages.length - 1 : prev - 1
//   );
// };

// const nextImage = () => {
//   setCurrentImage((prev) =>
//     prev === progressImages.length - 1 ? 0 : prev + 1
//   );
// };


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
//             <h1 className="text-3xl font-serif mb-4">AEROCITY</h1>
//             <p className="text-sm mb-4">
//               Open Plots @ Shamshabad, Hyderabad
//             </p>
//             <p className="text-sm leading-7 text-gray-200 mb-6">
//               Aerocity is a premium plotting project with a motto of creating world-class habitat for both commercial & residential purposes.            </p>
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
//           RERA NO: P02400002801
//         </p>

//         <div className="flex justify-center mb-8">
//           <span className="bg-[#FFC107] text-white px-10 py-3 rounded-lg text-sm font-semibold">
//             1.28Cr Onwards
//           </span>
//         </div>

//         <p className="max-w-4xl mx-auto text-gray-600 text-sm leading-7">
//           IRA Aerocity is a flagship project in a right place and at the right time. A masterpiece in Imagineering and well developed, IRA Aerocity offers plots for villas, centrally placed commercial spaces, and club recreation in one place for empowered living. It's built on par with global standards, with internal roads with street lights, flora and foliage, and activity-specific pockets for wholesome living.
//         </p>
//       </section>

//       {/* ================= PROJECT HIGHLIGHTS GRID ================= */}
//       <section className="w-[92%] md:w-[85%] mx-auto py-24 text-center py-20 bg-white">
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-y-20 gap-x-10">
//           <HighlightItem
//             icon="/images/ira-nilay/projecthighlights/large-icon1.jpg"
//             title="Total land"
//             value="85 Acres"
//           />
//           <HighlightItem
//             icon="/images/ira-nilay/projecthighlights/large-icon2.jpg"
//             title="Residential Plot"
//             value="267 to 1000 sq.yards"
//           />
//          <HighlightItem
//             icon="/images/ira-nilay/projecthighlights/large-icon6.jpg"
//             title="Commercial Plot"
//             value="1000 to 4300 sq.yards"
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
//       <section className="w-[92%] md:w-[85%] mx-auto py-4 text-center bg-white">
//   <div className="max-w-7xl mx-auto px-6">
//     <h2 className="text-center text-4xl font-serif text-[#2E3192] mb-12">
//       PLANS
//     </h2>

//     <div className="grid md:grid-cols-[240px_1fr] gap-10 items-start">

//       {/* LEFT SIDEBAR (STICKY) */}
//       <div className="sticky top-24">
//         <div className="bg-[#FDE2D6] rounded-xl h-[500px] flex flex-col overflow-hidden">

//           {[
//             {
//               key: "property",
//               label: "Property",
//               icon: "/images/m3/plan-property-icon.png",
//             },
//             {
//               key: "site",
//               label: "Site Plan",
//               icon: "/images/m3/plan-siteplan-icon.png",
//             },
//             {
//               key: "location",
//               label: "Location",
//               icon: "/images/m3/plan-location-icon.png", // ✅ fixed typo
//             },
//           ].map((item) => (
//             <div
//               key={item.key}
//               onClick={() => setActive(item.key)}
//               className={`flex-1 flex flex-col items-center justify-center gap-3 cursor-pointer transition-all
//                 ${
//                   active === item.key
//                     ? "bg-[#FAD1C1] text-[#D25A2B]"
//                     : "text-gray-600 hover:bg-[#fde9e0]"
//                 }`}
//             >
//               <img
//                 src={item.icon}
//                 alt={item.label}
//                 className="w-9 h-9 object-contain"
//               />
//               <p className="text-sm font-medium">{item.label}</p>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* RIGHT CONTENT AREA */}
//       <div className="relative h-[500px] rounded-xl bg-[#E5E5E5] flex items-center justify-center overflow-hidden">

//         {/* PROPERTY */}
//         {active === "property" && (
//           <img
//             src="/images/m3/property-plan.jpg"
//             alt="Property Plan"
//             className="w-full h-full object-contain"
//           />
//         )}

//         {/* SITE PLAN */}
//         {active === "site" && (
//           <div className="flex flex-col items-center text-gray-500">
//             <svg
//               width="44"
//               height="44"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//               className="mb-3"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={1.5}
//                 d="M12 9v3m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
//               />
//             </svg>
//             <p className="text-sm">Site plan coming soon</p>
//           </div>
//         )}

//         {/* LOCATION */}
//         {active === "location" && (
//           <div className="flex flex-col items-center text-gray-500">
//             <svg
//               width="44"
//               height="44"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//               className="mb-3"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={1.5}
//                 d="M12 21s-6-5.686-6-10a6 6 0 1112 0c0 4.314-6 10-6 10z"
//               />
//             </svg>
//             <p className="text-sm">Location map coming soon</p>
//           </div>
//         )}
//       </div>

//     </div>
//   </div>
// </section>



//       {/* ================= ELEVATE ================= */}
//       <section className="w-[92%] md:w-[85%] mx-auto py-24 grid md:grid-cols-2 gap-16 items-center">
//         <div>
//           <h2 className="text-4xl font-serif text-[#2f2b7c] mb-6">
//             WHERE THE CITY<br /> COMES ALIVE IN MEGA<br/>
//             Life
//           </h2>

//           <p className="text-sm text-gray-600 mb-6 leading-7 max-w-xl">
//             The 85-acre green paradise in the backyard of Rajiv Gandhi International Airport is where an integrated community built in plenty of lung spaces. The integrated layout offers a modern lifestyle nestled in luxuriant greens, wide roads, activity zones, and the recreation of a clubhouse. It's a paradise with collaborative spaces meant for proactive residents who appreciate better things in life.          </p>

//           <a
//             href="https://irarealty.in/cms/assets/uploads/3b5ad7b19afe1089ab7f5310000d6fc4.pdf"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="bg-[#2f2b7c] text-white px-6 py-3 rounded-md text-sm inline-block mr-4"
//           >
//             Download Brochure
//           </a>

          
//         </div>

//         <div className="relative flex justify-center">
//           <div
//             className="absolute w-[500px] -top-14 h-[350px] bg-no-repeat bg-contain bg-center"
//             style={{
//               backgroundImage: "url('/images/ira-nilay/download.jpg')",
//             }}
//           />
//           <img
//             src="/images/Township/elevate.jpeg"
//             className="relative z-10 w-[450px] rounded-xl shadow-lg"
//             alt="Elevate"
//           />
//         </div>
//       </section>

//       {/* ================= AMENITIES ================= */}
//       <section className="w-[92%] md:w-[85%] mx-auto py-2">
//   <h2 className="text-4xl font-serif text-[#2f2b7c] text-center mb-16">
//     AMENITIES
//   </h2>

//   <div className="grid md:grid-cols-[300px_1fr] gap-10 items-stretch">

//     {/* LEFT WHITE CARD */}
//     <div className="bg-white rounded-md px-10 py-14 flex flex-col justify-center shadow-sm">
//       {["highlights", "clubhouse"].map((t, i) => (
//         <button
//           key={t}
//           onClick={() => setActiveAmenity(t)}
//           className={`text-left text-lg pb-4 transition ${
//             i === 0 ? "border-b mb-8" : ""
//           } ${
//             activeAmenity === t
//               ? "text-[#2f2b7c] font-semibold border-gray-300"
//               : "text-gray-400 border-gray-200 hover:text-gray-600"
//           }`}
//         >
//           {t.toUpperCase()}
//         </button>
//       ))}
//     </div>

//     {/* RIGHT PEACH BOX */}
//     <div className="bg-[#FFF3EC] rounded-md px-16 py-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-14 gap-y-10">

//       {/* ===== HIGHLIGHTS ===== */}
//       {activeAmenity === "highlights" && (
//         <>
//           <AmenityItem
//             icon="/images/ira-nilay/amenities/IraAspiration-entry-icon.png"
//             text="North & South Entrance"
//           />
//           <AmenityItem
//             icon="/images/ira-nilay/amenities/IraAspiration-road-icon.png"
//             text="100 ft Main Road"
//           />
//           <AmenityItem
//             icon="/images/ira-nilay/amenities/IraAspiration-cctv-icon.png"
//             text="CCTV Surveillance"
//           />

//           <AmenityItem
//             icon="/images/ira-nilay/amenities/IraAspiration-walk-icon.png"
//             text="Pedestrian Track"
//           />
//           <AmenityItem
//             icon="/images/ira-nilay/amenities/noun-gazebo.png"
//             text="Gazebos"
//           />
//           <AmenityItem
//             icon="/images/ira-nilay/amenities/noun-fountain.png"
//             text="Water bodies"
//           />

//           <AmenityItem
//             icon="/images/ira-nilay/amenities/IraAspiration-activity-icon.png"
//             text="Activity Zones"
//           />
//           <AmenityItem
//             icon="/images/ira-nilay/amenities/IraAspiration-seating-icon.png"
//             text="Seating areas"
//           />
//           <AmenityItem
//             icon="/images/ira-nilay/amenities/IraAspiration-wall-icon.png"
//             text="All round Compound wall"
//           />
//         </>
//       )}

//       {/* ===== CLUBHOUSE ===== */}
//       {activeAmenity === "clubhouse" && (
//         <>
//           <AmenityItem
//             icon="/images/ira-nilay/amenities/iraAspiration-gym-icon.png"
//             text="Gym"
//           />
//           <AmenityItem
//             icon="/images/ira-nilay/amenities/iraAspiration-library-icon.png"
//             text="Library"
//           />
//           <AmenityItem
//             icon="/images/ira-nilay/amenities/iraAspiration-spa-icon.png"
//             text="Spa / Salon"
//           />
//           <AmenityItem
//             icon="/images/ira-nilay/amenities/noun-cafeteria.png"
//             text="Coffee Shop"
//           />
//           <AmenityItem
//             icon="/images/ira-nilay/amenities/IraAspiration-swimmingpool-icon.png"
//             text="Swimming Pool"
//           />
//           <AmenityItem
//             icon="/images/ira-nilay/amenities/IraAspiration-indoor-icon.png"
//             text="Indoor Games"
//           />
//         </>
//       )}
//     </div>
//   </div>
// </section>


      
//       {/* ================= LIVE PROGRESS ================= */}
//      <section className="py-24">
//   {/* PINK BACKGROUND BOX */}
//   <div className="relative bg-[#FBF1EA] max-w-6xl mx-auto rounded-3xl px-12 py-24 overflow-hidden">

//     {/* BACKGROUND IMAGE INSTEAD OF WHITE SEED */}
//     <div
//       className="absolute right-12 -mt-33 top-40 bottom-50 w-[560px]  bg-no-repeat bg-contain bg-center opacity-100 z-0"
//       style={{
//         backgroundImage: "url('/images/Township/backgroundimage.png')",
//       }}
//     ></div>

//     <div className="grid lg:grid-cols-2 gap-20 items-center relative z-10">

//       {/* LEFT CONTENT */}
//       <div>
//         <h2 className="text-4xl font-serif text-[#2f2b7c] mb-6">
//             VIEW IRA AEROCITY'S <br/>
//           LIVE PROGRESS
//         </h2>

//         <p className="text-sm text-gray-700 max-w-md mb-10 leading-7">
//           Take a look at the recent developments and progress of your dream home,
//           as we get it ready for you.
//         </p>

//         {/* LEGEND */}
//         <div className="flex items-center gap-10 mb-10 text-sm">
//           <div className="flex items-center gap-2">
//             <span className="w-2 h-2 rounded-full bg-yellow-400"></span>
//             <span>Plan</span>
//           </div>
//           <div className="flex items-center gap-2">
//             <span className="w-2 h-2 rounded-full bg-green-500"></span>
//             <span>Finished</span>
//           </div>
//         </div>

//         {/* PROGRESS BARS */}
//         {[
//           { title: "Structures", plan: 100, done: 87 },
//           { title: "Finishes", plan: 97, done: 84 },
//           { title: "Amenities", plan: 99, done: 85 },
//         ].map((item) => (
//           <div key={item.title} className="mb-8">
//             <div className="flex justify-between text-sm mb-2">
//               <span>{item.title}</span>
//               <div className="flex gap-6">
//                 <span className="text-yellow-600">{item.plan}%</span>
//                 <span className="text-green-600">{item.done}%</span>
//               </div>
//             </div>

//             <div className="relative h-2 bg-[#F1E3DA] rounded-full overflow-hidden">

//   {/* PLAN – YELLOW (BACKGROUND BAR) */}
//   <div
//     className="absolute left-0 top-0 h-full bg-yellow-400 rounded-full"
//     style={{ width: `${item.plan}%` }}
//   />

//   {/* FINISHED – DARK GREEN (ON TOP) */}
//   <div
//     className="absolute left-0 top-0 h-full bg-green-700 rounded-full"
//     style={{ width: `${item.done}%` }}
//   />
// </div>

//           </div>
//         ))}
//       </div>

//       {/* RIGHT IMAGE CAROUSEL */}
//       <div className="relative flex justify-center items-center">

//         {/* IMAGE */}
//         <img
//           src={progressImages[currentImage]}
//           alt="Site Progress"
//           className="relative z-10 w-[380px] h-[480px] object-cover rounded-xl"
//         />

//         {/* LEFT ARROW */}
//         <button
//           onClick={prevImage}
//           className="absolute left-6 z-20 w-10 h-10 flex items-center justify-center 
//                      bg-black/30 text-white rounded-full 
//                      hover:bg-black/50 transition"
//         >
//           ‹
//         </button>

//         {/* RIGHT ARROW */}
//         <button
//           onClick={nextImage}
//           className="absolute right-6 z-20 w-10 h-10 flex items-center justify-center 
//                      bg-black/30 text-white rounded-full 
//                      hover:bg-black/50 transition"
//         >
//           ›
//         </button>

//         {/* DOTS */}
//         <div className="absolute bottom-4 flex gap-2 z-20">
//           {progressImages.map((_, i) => (
//             <span
//               key={i}
//               className={`w-2 h-2 rounded-full ${
//                 currentImage === i ? "bg-white" : "bg-white/50"
//               }`}
//             />
//           ))}
//         </div>
//       </div>

//     </div>
//   </div>
// </section>
//     </main>
//   );
// }




"use client";

import { useEffect, useState } from "react";

export default function Aerocity() {
  const [project, setProject] = useState<any>(null);
  const [current, setCurrent] = useState(0);
  const [activeAmenity, setActiveAmenity] = useState(0); // ✅ FIX
  const [progressIndex, setProgressIndex] = useState(0);

  /* ================= FETCH API ================= */
  useEffect(() => {
    fetch("https://irarealty.in/cms/api/Project/getProjectDetail/aerocity")
      .then((res) => res.json())
      .then((data) => setProject(data?.projectdetail))
      .catch(console.error);
  }, []);

  /* ================= HERO AUTO SLIDER ================= */
  useEffect(() => {
    if (!project?.section1?.length) return;

    const id = setInterval(() => {
      setCurrent((p) => (p + 1) % project.section1.length);
    }, 3000);

    return () => clearInterval(id);
  }, [project]);

  /* ================= LIVE PROGRESS AUTO ================= */
  useEffect(() => {
    if (!project?.section7?.gallery?.length) return;

    const id = setInterval(() => {
      setProgressIndex(
        (p) => (p + 1) % project.section7.gallery.length
      );
    }, 4000);

    return () => clearInterval(id);
  }, [project]);

  if (!project)
  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <img
        src="https://irarealty.in/static/media/Loading.ee31ead273f784c48280.gif"
        alt="Loading..."
        className="w-20 md:w-28"
      />
    </div>
  );


  const section1 = project.section1 || [];
  const section2 = project.section2 || {};
  const section3 = project.section3 || {};
  const section4 = project.section4 || {};
  const section5 = project.section5 || {};
  const section7 = project.section7 || {};

  const slides = section1.map((s: any) => s.largeimg_url);

  /* ================= AMENITIES ================= */
  const categories = section5?.section_card?.category || [];
  const activeCategory = categories[activeAmenity] || categories[0];

  /* ================= LIVE PROGRESS FUNCTIONS ================= */
  const nextImage = () =>
    setProgressIndex((p) => (p + 1) % section7.gallery.length);

  const prevImage = () =>
    setProgressIndex((p) =>
      p === 0 ? section7.gallery.length - 1 : p - 1
    );

  return (
    <main className="bg-white">

      {/* ================= HERO ================= */}
      <section className="relative h-screen overflow-hidden">
        {slides.map((img: string, i: number) => (
          <img
            key={i}
            src={img}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
              current === i ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        {current === 0 && section1[0] && (
          <div className="absolute top-24 left-6 md:left-12 max-w-xl backdrop-blur-md bg-black/50 text-white p-8 rounded-xl">
            <h1 className="text-3xl font-serif mb-4">
              {section1[0]?.title}
            </h1>

            <div
              dangerouslySetInnerHTML={{
                __html: section1[0]?.description || "",
              }}
            />
          </div>
        )}
      </section>

      {/* ================= PROJECT HIGHLIGHTS ================= */}
      {section2?.title && (
        <section className="w-[92%] md:w-[85%] mx-auto py-24 text-center">
          <h2 className="text-4xl font-serif text-[#2f2b7c] mb-6">
            {section2.title}
          </h2>

          <p>RERA NO: {section2.rera_no}</p>

          <div className="flex justify-center my-6">
            <span className="bg-[#FFC107] text-white px-8 py-3 rounded-md">
              {section2.price}
            </span>
          </div>

          <div
            dangerouslySetInnerHTML={{
              __html: section2.description,
            }}
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mt-16">
            {section2.section_card?.map((item: any, i: number) => (
              <div key={i}>
                <img src={item.icon_url} className="w-16 h-16 mx-auto mb-4" />
                <p>{item.title}</p>
                <p className="text-[#8b6b2e]">{item.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ================= PLANS (IRA STYLE UI) ================= */}
{section3?.section_card?.length > 0 && (
  <section className="w-[92%] md:w-[85%] mx-auto py-24 text-center bg-white">
    <div className="max-w-7xl mx-auto px-6">
      <h2 className="text-center text-4xl font-serif text-[#2E3192] mb-12">
        {section3.title}
      </h2>

      <div className="grid md:grid-cols-[240px_1fr] gap-10 items-start">

        {/* LEFT SIDEBAR */}
        <div className="sticky top-24">
          <div className="bg-[#FDE2D6] rounded-xl h-[500px] flex flex-col overflow-hidden">

            {section3.section_card.map((item: any, i: number) => (
              <div
                key={i}
                className="flex-1 flex flex-col items-center justify-center gap-3 cursor-pointer transition-all hover:bg-[#FAD1C1]"
              >
                {item.tab_icon && (
                  <img
                    src={item.tab_icon}
                    className="w-9 h-9 object-contain"
                  />
                )}

                <p className="text-sm font-medium">
                  {item.tab_title || "Plan"}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT PREVIEW AREA */}
        <div className="relative h-[500px] rounded-xl bg-[#E5E5E5] flex items-center justify-center overflow-hidden">

          {/* IF IMAGE EXISTS */}
          {section3.section_card[0]?.tab_iframe_url ? (
            <iframe
              src={section3.section_card[0].tab_iframe_url}
              className="w-full h-full border-0"
            />
          ) : (
            <div className="text-gray-500 text-sm">
              Preview not available
            </div>
          )}

        </div>
      </div>
    </div>
  </section>
)}


      {/* ================= SECTION 4 ================= */}
      {section4?.image_url && (
  <section className="w-[92%] md:w-[85%] mx-auto py-24 grid md:grid-cols-2 gap-16 items-center">

    {/* LEFT SIDE */}
    <div>
      <h2 className="text-4xl font-serif text-[#2f2b7c] uppercase mb-6 leading-tight">
        {section4.title}
      </h2>

      <div
        dangerouslySetInnerHTML={{ __html: section4.description }}
        className="text-gray-600 leading-7"
      />
    </div>

    {/* RIGHT SIDE WITH BACKGROUND SHAPE */}
    <div className="relative flex justify-center items-center">

      {/* Beige Background Shape */}
      <div
        className="
          absolute
          w-[320px] md:w-[480px]
          h-[300px] md:h-[380px]
          bg-no-repeat
          bg-[length:97%_100%]
          bg-[position:right_center]
          bg-[url('https://irarealty.in/static/media/Welcome-To-Ira-background.3618cfed43a0d9e365dd.jpg')]
        "
      />

      {/* Main Image */}
      <img
        src={section4.image_url}
        alt="section image"
        className="relative z-10 w-full max-w-md md:max-w-[480px] rounded-2xl shadow-xl"
      />

    </div>

  </section>
)}


      {/* ================= AMENITIES ================= */}
      {categories.length > 0 && (
        <section className="w-[92%] md:w-[85%] mx-auto py-24">
          <h2 className="text-4xl font-serif text-center mb-16">
            {section5.title}
          </h2>

          <div className="grid md:grid-cols-[300px_1fr] gap-10">

            {/* LEFT MENU */}
            <div className="bg-white shadow px-10 py-14">
              {categories.map((cat: any, i: number) => (
                <button
                  key={i}
                  onClick={() => setActiveAmenity(i)}
                  className={`block w-full text-left text-lg pb-4 mb-6 ${
                    activeAmenity === i
                      ? "text-[#2f2b7c] font-semibold"
                      : "text-gray-400"
                  }`}
                >
                  {cat.title}
                </button>
              ))}
            </div>

            {/* RIGHT GRID */}
            <div className="bg-[#FFF3EC] rounded-md px-16 py-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
              {activeCategory?.amenities?.map((a: any, i: number) => (
                <div key={i} className="flex items-center gap-4">
                  <img src={a.icon_url} className="w-8" />
                  <span>{a.title}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

    
      {/* ================= LIVE PROGRESS (SAME UI DESIGN) ================= */}
{section7?.gallery?.length > 0 && (
  <section className="py-24">
    <div className="relative bg-[#FBF1EA] max-w-6xl mx-auto rounded-3xl px-12 py-24 overflow-hidden">

      {/* background shape */}
      <div className="absolute right-0 top-0 bottom-0 w-[420px] bg-white/30 rounded-l-full"></div>

      <div className="grid lg:grid-cols-2 gap-20 items-center relative z-10">

        {/* LEFT CONTENT */}
        <div>
          <h2 className="text-4xl font-serif text-[#2f2b7c] mb-6">
            {section7.title}
          </h2>

          <p className="text-sm text-gray-700 max-w-md mb-10 leading-7">
            Take a look at the recent developments and progress of your dream
            home, as we get it ready for you.
          </p>

          {/* LEGEND */}
          <div className="flex items-center gap-10 mb-10 text-sm">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-yellow-400"></span>
              <span>Plan</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-600"></span>
              <span>Finished</span>
            </div>
          </div>

          {/* PROGRESS BARS */}
          {[
            { title: "Structures", plan: 100, done: section7.str_plan },
            { title: "Finishes", plan: 97, done: section7.finished },
            { title: "Amenities", plan: 99, done: section7.ame_plan },
          ].map((item) => (
            <div key={item.title} className="mb-8">

              <div className="flex justify-between text-sm mb-2">
                <span>{item.title}</span>

                <div className="flex gap-6">
                  <span className="text-yellow-600">● {item.plan}%</span>
                  <span className="text-green-600">● {item.done}%</span>
                </div>
              </div>

              {/* BAR */}
              <div className="relative h-2 bg-[#F1E3DA] rounded-full overflow-hidden">

                {/* PLAN */}
                <div
                  className="absolute left-0 top-0 h-full bg-yellow-400"
                  style={{ width: `${item.plan}%` }}
                />

                {/* FINISHED */}
                <div
                  className="absolute left-0 top-0 h-full bg-green-600"
                  style={{ width: `${item.done || 0}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT IMAGE CAROUSEL */}
        <div className="relative flex justify-center items-center">

          <img
            src={section7.gallery[progressIndex]}
            className="relative z-10 w-[420px] h-[480px] object-cover rounded-xl"
          />

          {/* LEFT BUTTON */}
          <button
            onClick={prevImage}
            className="absolute left-4 z-20 w-10 h-10 flex items-center justify-center bg-black/30 text-white rounded-full"
          >
            ‹
          </button>

          {/* RIGHT BUTTON */}
          <button
            onClick={nextImage}
            className="absolute right-4 z-20 w-10 h-10 flex items-center justify-center bg-black/30 text-white rounded-full"
          >
            ›
          </button>

          {/* DOTS */}
          <div className="absolute bottom-4 flex gap-2 z-20">
            {section7.gallery.map((_: any, i: number) => (
              <span
                key={i}
                className={`w-2 h-2 rounded-full ${
                  progressIndex === i ? "bg-white" : "bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
)}

    </main>
  );
}
