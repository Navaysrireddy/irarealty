// "use client";

// import { useState, useEffect } from "react";

// /* ---------- AMENITY ITEM (IMAGE BASED) ---------- */
// function AmenityItem({ icon, text }: { icon: string; text: string }) {
//   return (
//     <div className="flex items-start gap-4 text-[15px] text-[#3f3f3f]">
//       <img src={icon} alt={text} className="w-5 h-5 mt-1 object-contain" />
//       <span>{text}</span>
//     </div>
//   );
// }

// /* ---------- PROJECT HIGHLIGHT ITEM ---------- */
// function HighlightItem({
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

// export default function ApartmentDetailPage() {
//   /* ---------- HERO SLIDER ---------- */
//   const slides = [
//     "/images/moonglade/slide1.jpg",
//     "/images/moonglade/slide2.jpg",
//     "/images/moonglade/slide3.jpg",
//   ];

//   const slideCaptions = [
//     "Be Seen @Kokapet, Opp Exit 18 A",
//     "Iconic Living at Kokapet, Narsingi",
//     "Starlight Clubhouse - 1,35,000 Sft",
//   ];

//   const [current, setCurrent] = useState(0);

//   useEffect(() => {
//     const id = setInterval(
//       () => setCurrent((p) => (p + 1) % slides.length),
//       3000
//     );
//     return () => clearInterval(id);
//   }, []);

//   /* ---------- AMENITIES ---------- */
//  const [activeAmenity, setActiveAmenity] = useState<
//   "waterfront" | "landscape" | "clubhouse"
// >("waterfront");


//   return (
//     <main className="bg-white">
//       {/* ================= HERO ================= */}
//       <section className="relative h-screen overflow-hidden">
//         {slides.map((img, i) => (
//           <img
//             key={i}
//             src={img}
//             className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
//               current === i ? "opacity-100" : "opacity-0"
//             }`}
//             alt={`slide-${i}`}
//           />
//         ))}

//         {(current === 0 || current === 1) && (
//           <div className="absolute inset-0 bg-black/20" />
//         )}

//         {/* Bottom strip */}
//         <div className="absolute bottom-0 left-0 w-full flex h-[52px]">
//           <div className="bg-[#FFC107] w-[55%] min-w-[260px] flex items-center justify-center gap-4 text-sm font-medium">
//             ← {current + 1} / {slides.length} →
//           </div>
//           <div className="flex-1 bg-white px-8 flex items-center text-sm text-gray-700">
//             {slideCaptions[current]}
//           </div>
//         </div>
//       </section>

//       {/* ================= PROJECT HIGHLIGHTS ================= */}
//       <section className="w-[92%] md:w-[85%] mx-auto py-24 text-center">
//   {/* Heading */}
//   <h2 className="text-4xl md:text-5xl font-serif text-[#2f2b7c] tracking-wide mb-6">
//     PROJECT HIGHLIGHTS
//   </h2>

//   {/* RERA */}
//   <p className="text-sm font-medium text-gray-800 mb-6">
//     RERA NO: P02400009267
//   </p>

//   {/* Price Button */}
//   <div className="flex justify-center mb-8">
//     <span className="bg-[#FFC107] text-white px-10 py-3 rounded-lg text-sm font-semibold">
//       Starts from 9499 per sft
//     </span>
//   </div>

//   {/* Description */}
//   <p className="max-w-4xl mx-auto text-gray-600 text-sm leading-7 mb-20">
//     Moonglade is a premium gated community in Kokapet, Hyderabad, offering
//     luxury 3 & 4 BHK flats with panoramic views and modern amenities.
//     Experience elegant living with top security, serene surroundings,
//     and excellent connectivity.
//   </p>

//   {/* HIGHLIGHTS GRID */}
//   <div className="grid grid-cols-2 md:grid-cols-4 gap-y-20 gap-x-10">
//     <HighlightItem
//       icon="/images/ira-nilay/projecthighlights/large-icon1.jpg"
//       title="Project area"
//       value="7 Acres"
//     />
//     <HighlightItem
//       icon="/images/ira-nilay/projecthighlights/large-icon2.jpg"
//       title="Number of Flats"
//       value="425"
//     />
//     <HighlightItem
//       icon="/images/ira-nilay/projecthighlights/large-icon3.jpg"
//       title="Apartment size"
//       value="1,555 – 1,855 sq.ft"
//     />
//     <HighlightItem
//       icon="/images/ira-nilay/projecthighlights/large-icon4.jpg"
//       title="Parking"
//       value="Single level"
//     />
//     <HighlightItem
//       icon="/images/ira-nilay/projecthighlights/large-icon5.jpg"
//       title="Apartments"
//       value="3 BHK"
//     />
//     <HighlightItem
//       icon="/images/ira-nilay/projecthighlights/large-icon6.jpg"
//       title="Towers"
//       value="6 Towers, G+5"
//     />
//     <HighlightItem
//       icon="/images/ira-nilay/projecthighlights/large-icon7.jpg"
//       title="Clubhouse"
//       value="23,000 sq.ft"
//     />
//     <HighlightItem
//       icon="/images/ira-nilay/projecthighlights/large-icon8.jpg"
//       title="Approved by"
//       value="RERA"
//     />
//   </div>
// </section>



//       {/* ================= kokapet ================= */}
//       <section className="w-[92%] md:w-[85%] mx-auto py-24 grid md:grid-cols-2 gap-16 items-center">
//   {/* LEFT CONTENT */}
//   <div>
//     <h2 className="text-4xl font-serif text-[#2f2b7c] mb-6">
//       BE SEEN IN KOKAPET
//     </h2>

//     <p className="text-sm text-gray-600 mb-6 leading-7 max-w-xl">
//       Discover premium 3BHK and 4BHK luxury apartments at Moonglade,
//       Kokapet. Each apartment is meticulously crafted for modern families,
//       offering the perfect blend of luxury and practicality.
//     </p>

//     <ul className="text-sm text-gray-600 leading-7 mb-8 space-y-2 list-disc list-inside">
//       <li>Location: Financial District, Narsingi</li>
//       <li>Area: 14 Acres of lush, meticulously planned space</li>
//       <li>Units: 2400 Flats with expansive configurations</li>
//       <li>Apartment Sizes: 1400–3950 sq. ft.</li>
//       <li>Towers: Aries, Bellatrix, Castor, Delta, Electra, Fortuna, Gemini</li>
//       <li>Clubhouse: Starlight – 135,000 sq. ft. of world-class amenities</li>
//       <li>Structure: 2 Basements + Stilt + 4 Podium Levels + 40 Floors</li>
//     </ul>

//     {/* DOWNLOAD BUTTON */}
//     <a
//       href="https://irarealty.in/cms/assets/uploads/d959af3ca260d7a0e3424528d75f6df0.pdf"
//       target="_blank"
//       rel="noopener noreferrer"
//       className="inline-flex items-center gap-3 bg-[#2f2b7c] text-white px-6 py-3 rounded-md text-sm"
//     >
//       <span className="w-6 h-6 flex items-center justify-center rounded-full border border-white">
//         ↓
//       </span>
//       Download Master Plan
//     </a>
//   </div>

//   {/* RIGHT IMAGE WITH SOFT BACKGROUND */}
//   <div className="relative flex justify-center">
//     {/* Background blob */}
//     <div
//       className="absolute w-[520px] h-[420px] bg-no-repeat bg-contain bg-center opacity-90"
//       style={{
//         backgroundImage: "url('/images/ira-nilay/download.jpg')",
//       }}
//     />

//     {/* Main image */}
//     <img
//       src="/images/moonglade.jpeg"
//       alt="Moonglade"
//       className="relative z-10 w-[450px] rounded-xl shadow-lg"
//     />
//   </div>
// </section>


// {/* ================= AMENITIES ================= */}
// <section className="w-[92%] md:w-[85%] mx-auto py-28">
//   <h2 className="text-4xl font-serif text-[#2f2b7c] text-center mb-20">
//     AMENITIES
//   </h2>

//   <div className="grid md:grid-cols-[300px_1fr] overflow-hidden rounded-lg">
//     {/* LEFT TABS */}
//     <div className="bg-white flex flex-col items-center justify-center gap-12 py-16 px-6">
//       <button
//         onClick={() => setActiveAmenity("waterfront")}
//         className={`text-lg ${
//           activeAmenity === "waterfront"
//             ? "text-[#2f2b7c] font-semibold"
//             : "text-gray-400"
//         }`}
//       >
//         Waterfront
//       </button>

//       <div className="w-24 h-px bg-gray-300" />

//       <button
//         onClick={() => setActiveAmenity("landscape")}
//         className={`text-lg ${
//           activeAmenity === "landscape"
//             ? "text-[#2f2b7c] font-semibold"
//             : "text-gray-400"
//         }`}
//       >
//         Landscapes
//       </button>

//       <div className="w-24 h-px bg-gray-300" />

//       <button
//         onClick={() => setActiveAmenity("clubhouse")}
//         className={`text-lg ${
//           activeAmenity === "clubhouse"
//             ? "text-[#2f2b7c] font-semibold"
//             : "text-gray-400"
//         }`}
//       >
//         Clubhouse
//       </button>
//     </div>

//     {/* RIGHT CONTENT */}
//     <div className="bg-[#FFF3EC] px-16 py-20 
//                 grid sm:grid-cols-2 lg:grid-cols-3 
//                 gap-x-20 gap-y-14
//                 min-h-[520px]">
      
//       {/* WATERFRONT */}
//       {activeAmenity === "waterfront" && (
//   <>
//     <AmenityItem icon="/images/ira-nilay/amenities/iraAspiration-gym-icon.png" text="Zen Zone" />
//     <AmenityItem icon="/images/ira-nilay/amenities/iraAspiration-gymnasium-icon.png" text="Cricket Pitch" />
//     <AmenityItem icon="/images/ira-nilay/amenities/nonu-vegetation.png" text="Tree House" />
//     <AmenityItem icon="/images/ira-nilay/amenities/noun-crosswalk.png" text="Elevated Walkway" />
//     <AmenityItem icon="/images/ira-nilay/amenities/iraAspiration-gym-icon.png" text="Outdoor Gymnasium" />
//     <AmenityItem icon="/images/ira-nilay/amenities/iraAspiration-swimmingpool-icon.png" text="Aquatic Pool" />
//     <AmenityItem icon="/images/ira-nilay/amenities/creche.png" text="Camping Space" />
//     <AmenityItem icon="/images/ira-nilay/amenities/iraAspiration-seniorcitizen-icon.png" text="Senior Citizen Park" />
//     <AmenityItem icon="/images/ira-nilay/amenities/noun-poolside.png" text="Sun Deck" />
//   </>
// )}


//       {/* LANDSCAPES & WATERSCAPES */}
//       {activeAmenity === "landscape" && (
//   <>
//     <AmenityItem icon="/images/ira-nilay/amenities/iraAspiration-multipurpose-icon.png" text="Cycling Track" />
//     <AmenityItem icon="/images/ira-nilay/amenities/noun-yoga.png" text="Yoga Lawn" />
//     <AmenityItem icon="/images/ira-nilay/amenities/noun-cafeteria.png" text="Kiosk" />
//     <AmenityItem icon="/images/ira-nilay/amenities/noun-fountain.png" text="Sculpture Garden" />
//     <AmenityItem icon="/images/ira-nilay/amenities/iraAspiration-amphitheatre-icon.png" text="Mini Amphitheater" />
//     <AmenityItem icon="/images/ira-nilay/amenities/noun-gazebo.png" text="Outdoor Dining" />
//     <AmenityItem icon="/images/ira-nilay/amenities/iraAspiration-basketball-icon.png" text="Children’s Play Area" />
//   </>
// )}


//       {/* CLUBHOUSE */}
//       {activeAmenity === "clubhouse" && (
//   <>
//     <AmenityItem icon="/images/ira-nilay/amenities/noun-gazebo.png" text="Supermarket" />
//     <AmenityItem icon="/images/ira-nilay/amenities/iraAspiration-seniorcitizen-icon.png" text="Medical Center" />
//     <AmenityItem icon="/images/ira-nilay/amenities/iraAspiration-seniorcitizen-icon.png" text="Business Center" />
//     <AmenityItem icon="/images/ira-nilay/amenities/noun-gazebo.png" text="Banquet Hall" />
//     <AmenityItem icon="/images/ira-nilay/amenities/iraAspiration-gymnasium-icon.png" text="Kids Play Zone" />
//     <AmenityItem icon="/images/ira-nilay/amenities/iraAspiration-spa-icon.png" text="Spa / Salon" />
//     <AmenityItem icon="/images/ira-nilay/amenities/iraAspiration-amphitheatre-icon.png" text="Mini Theaters" />
//     <AmenityItem icon="/images/ira-nilay/amenities/iraAspiration-gym-icon.png" text="Gym" />
//     <AmenityItem icon="/images/ira-nilay/amenities/yoga-studio.png" text="Yoga & Meditation Area" />
//     <AmenityItem icon="/images/ira-nilay/amenities/iraAspiration-badminton-icon.png" text="Badminton Courts" />
//     <AmenityItem icon="/images/ira-nilay/amenities/noun-cafeteria.png" text="Coffee Shop" />
//     <AmenityItem icon="/images/ira-nilay/amenities/iraAspiration-library-icon.png" text="Library" />
//     <AmenityItem
//       icon="/images/ira-nilay/amenities/iraAspiration-swimmingpool-icon.png"
//       text="2 Swimming Pools with Tropical Landscapes"
//     />
//   </>
// )}

//     </div>
//   </div>
// </section>


      
//     </main>
//   );
// }






"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function ApartmentDetailPage() {
  const { slug } = useParams<{ slug: string }>();

  const [project, setProject] = useState<any>(null);
  const [current, setCurrent] = useState(0);
  const [activeAmenity, setActiveAmenity] = useState(0);

  /* ================= FETCH DATA ================= */
  useEffect(() => {
    if (!slug) return;

    fetch(`https://irarealty.in/cms/api/Project/getProjectDetail/${slug}`)
      .then((res) => res.json())
      .then((data) => {
        setProject(data?.projectdetail);
      })
      .catch((err) => console.error(err));
  }, [slug]);

  /* ================= HERO AUTO SLIDE ================= */
  useEffect(() => {
    if (!project?.section1?.length) return;

    const id = setInterval(() => {
      setCurrent((prev) => (prev + 1) % project.section1.length);
    }, 3000);

    return () => clearInterval(id);
  }, [project]);

  if (!project) {
    return <div className="p-10 text-center">Loading...</div>;
  }

  return (
    <main className="bg-white">

      {/* ================= HERO SLIDER ================= */}
      <section className="relative h-screen overflow-hidden">

  {/* Slides */}
  {project.section1?.map((img: any, i: number) => (
    <img
      key={i}
      src={img.largeimg_url}
      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
        current === i ? "opacity-100" : "opacity-0"
      }`}
      alt="slider"
    />
  ))}

  {/* Bottom Counter Bar */}
  <div className="absolute -bottom-2 left-0 w-full flex h-[60px]">

    {/* Yellow Counter */}
    <div className="bg-[#FFC107] w-[45%] min-w-[260px] flex items-center justify-center gap-6 text-sm font-medium">

      <button
        onClick={() =>
          setCurrent(
            current === 0
              ? project.section1.length - 1
              : current - 1
          )
        }
        className="text-lg"
      >
        ←
      </button>

      <span>
        {current + 1} / {project.section1.length}
      </span>

      <button
        onClick={() =>
          setCurrent(
            current === project.section1.length - 1
              ? 0
              : current + 1
          )
        }
        className="text-lg"
      >
        →
      </button>

    </div>

    {/* White Description */}
    <div className="flex-1 bg-[#e9edf1] px-8 flex items-center text-sm text-gray-700">
      {project.section1[current]?.small_description}
    </div>

  </div>

</section>


      {/* ================= PROJECT HIGHLIGHTS ================= */}
      <section className="w-[92%] md:w-[85%] mx-auto py-24 text-center">

        <h2 className="text-4xl md:text-5xl font-serif text-[#2f2b7c] mb-6">
          {project.section2?.title}
        </h2>

        <p className="text-sm font-medium text-gray-800 mb-6">
          RERA NO: {project.section2?.rera_no}
        </p>

        <div className="flex justify-center mb-8">
          <span className="bg-[#FFC107] text-white px-10 py-3 rounded-lg text-sm font-semibold">
            {project.section2?.price}
          </span>
        </div>

        <p
          dangerouslySetInnerHTML={{
            __html: project.section2?.description,
          }}
          className="max-w-4xl mx-auto text-gray-600 text-sm leading-7 mb-20"
        />

        {/* 🔥 HIGHLIGHTS GRID */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-20 gap-x-10">
          {project.section2?.section_card?.map((item: any, i: number) => (
            <div key={i} className="flex flex-col items-center text-center">

              <img
                src={item.icon_url}
                className="w-20 h-20 object-contain mb-5"
                alt={item.title}
              />

              <p className="text-sm text-gray-500 mb-1">
                {item.title}
              </p>

              <p className="text-sm font-medium text-[#8b6b2e]">
                {item.description}
              </p>

            </div>
          ))}
        </div>
      </section>

      {/* ================= ELEVATE SECTION ================= */}
      {project.section4 && (
  <section className="w-[92%] md:w-[85%] mx-auto py-24 grid md:grid-cols-2 gap-16 items-center">

    {/* LEFT SIDE */}
    <div>
      <h2 className="text-4xl font-serif text-[#2f2b7c] mb-6">
        {project.section_card?.title || project.section4?.title}
      </h2>

      <div
        dangerouslySetInnerHTML={{
          __html: project.section4?.description,
        }}
        className="text-sm text-gray-600 leading-7 mb-8"
      />

      {project.section4?.redirect_url && (
        <a
          href={project.section4.redirect_url}
          target="_blank"
          className="inline-block bg-[#2f2b7c] text-white px-6 py-3 rounded-md text-sm hover:bg-[#26226a] transition"
        >
          Download Brochure
        </a>
      )}
    </div>

    {/* RIGHT SIDE WITH BACKGROUND SHAPE */}
    <div className="relative flex justify-center items-center">

      {/* Background Shape */}
      <div
        className="
          absolute
          w-[320px] md:w-[520px]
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
        className="relative z-10 w-full md:w-[450px] rounded-xl shadow-lg"
        alt="elevate"
      />
    </div>

  </section>
)}


      {/* ================= AMENITIES ================= */}
      {project.section5?.section_card?.category && (
        <section className="w-[92%] md:w-[85%] mx-auto py-28">

          <h2 className="text-4xl font-serif text-[#2f2b7c] text-center mb-20">
            {project.section5?.title}
          </h2>

          <div className="grid md:grid-cols-[300px_1fr] overflow-hidden rounded-lg">

            {/* LEFT CATEGORY */}
            <div className="bg-white flex flex-col items-center justify-center gap-12 py-16 px-6">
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

            {/* RIGHT AMENITIES */}
            <div className="bg-[#FFF3EC] px-16 py-20 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-20 gap-y-14">

              {project.section5.section_card.category[
                activeAmenity
              ]?.amenities?.map((item: any, i: number) => (
                <div key={i} className="flex items-start gap-4 text-[15px] text-[#3f3f3f]">
                  <img
                    src={item.icon_url}
                    alt={item.title}
                    className="w-5 h-5 mt-1 object-contain"
                  />
                  <span>{item.title}</span>
                </div>
              ))}

            </div>
          </div>
        </section>
      )}

      {/* ================= SPECIFICATIONS ================= */}
      {project.section6?.section_card && (
        <section className="w-[92%] md:w-[85%] mx-auto py-24">

          <h2 className="text-4xl font-serif text-[#2f2b7c] text-center mb-20">
            {project.section6?.title}
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-16">

            {project.section6.section_card.map((item: any, i: number) => (
              <div key={i} className="text-center">

                <img
                  src={item.icon_url}
                  className="w-16 h-16 mx-auto mb-4"
                  alt={item.title}
                />

                <h4 className="font-semibold mb-2">
                  {item.title}
                </h4>

                <p
                  dangerouslySetInnerHTML={{
                    __html: item.description,
                  }}
                  className="text-sm text-gray-600 leading-6"
                />

              </div>
            ))}

          </div>
        </section>
      )}

    </main>
  );
}
