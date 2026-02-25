"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function IraNilay() {
  const { slug } = useParams<{ slug: string }>();
  const [project, setProject] = useState<any>(null);
  const [current, setCurrent] = useState(0);
  const [activeAmenity, setActiveAmenity] = useState(0);

  /* ================= FETCH DATA ================= */
  useEffect(() => {
    if (!slug) return;

    fetch(`https://irarealty.in/cms/api/Project/getProjectDetail/${slug}`)
      .then(res => res.json())
      .then(data => {
        setProject(data?.projectdetail);
      })
      .catch(err => console.error(err));
  }, [slug]);

  /* ================= HERO AUTO SLIDE ================= */
  useEffect(() => {
    if (!project?.section1?.length) return;

    const id = setInterval(() => {
      setCurrent(prev => (prev + 1) % project.section1.length);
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

  {/* Overlay for Slide 1 & 2 Only */}
  {(current === 0 || current === 1) && (
    <div className="absolute top-24 left-10 max-w-xl bg-black/60 backdrop-blur-md p-10 rounded-xl text-white">

      <h1 className="text-4xl font-serif mb-6">
        {project.section1[current]?.title}
      </h1>

      <p className="text-lg mb-6">
        {project.section1[current]?.small_description}
      </p>

      <div
        dangerouslySetInnerHTML={{
          __html: project.section1[current]?.description,
        }}
        className="text-sm leading-7 text-gray-200 mb-8"
      />

      {project.section1[current]?.enable_eng_button === "yes" && (
        <a
          href={project.section1[current]?.redirect_url}
          className="bg-[#3B2E8F] px-6 py-3 rounded-md inline-block"
        >
          Enquire Now
        </a>
      )}

    </div>
  )}

  {/* Bottom Navigation Bar */}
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
    <div className="flex-1 bg-white px-8 flex items-center text-sm text-gray-700">
      {project.section1[current]?.small_description}
    </div>

  </div>

</section>



  
{/* PROJECT HIGHLIGHTS */}
<section className="w-[90%] md:w-[85%] mx-auto py-16 text-center">

  <h2 className="text-4xl font-serif text-[#2f2b7c] mb-6">
    {project.section2?.title}
  </h2>

  <p className="text-sm mb-2">
    RERA NO: {project.section2?.rera_no}
  </p>

  <div className="bg-[#FFC107] inline-block px-8 py-3 rounded-lg text-white mb-10 text-sm font-medium">
    {project.section2?.price}
  </div>

    <p
    dangerouslySetInnerHTML={{
      __html: project.section2?.description || "",
    }}
    className="max-w-4xl mx-auto text-gray-600 text-sm leading-7 mb-12"
  />

  {/* ICON GRID */}
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-y-14">

    {project.section2?.section_card?.map((item: any, i: number) => {

      const values = [
        "7 Acres",
        "425",
        "1,555 sq.ft – 1,855 sq.ft",
        "Single level",
        "3 BHK",
        "6 Towers, G+5",
        "23,000 sq.ft",
        "RERA"
      ];

      const titles = [
        "Project area",
        "Number of Flats",
        "Apartment size",
        "Parking",
        "Apartments",
        "Towers",
        "Clubhouse",
        "Approved by"
      ];

      return (
        <div key={i} className="flex flex-col items-center text-center">

          {/* Gold Circle */}
          <div className="w-28 h-28  flex items-center justify-center mb-5">
            <img
              src={item.icon_url}
              alt="icon"
              className="w-18 h-18 object-contain mix-blend-multiply"
            />
          </div>

          {/* Title */}
          <p className="text-gray-600 text-sm mb-1">
            {titles[i]}
          </p>

          {/* Value */}
          <p className="text-[#8b6b2e] font-semibold text-base">
            {values[i]}
          </p>

        </div>
      );
    })}

  </div>

</section>



      
      {/* ================= ELEVATE SECTION ================= */}
<section className="w-[92%] md:w-[70%] mx-auto py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

  {/* LEFT CONTENT */}
  <div>
    <h2 className="
      font-serif
      text-2xl md:text-4xl
      tracking-[0.08em]
      leading-tight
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
      className="text-sm text-gray-600 leading-7 max-w-xl mb-6"
    />

    {project.section4?.redirect_url && (
      <a
        href={project.section4.redirect_url}
        className="bg-[#2f2b7c] text-white px-6 py-3 rounded-md inline-block hover:bg-[#26226a] transition"
      >
        Download Brochure
      </a>
    )}
  </div>

  {/* RIGHT SIDE IMAGE WITH BACKGROUND SHAPE */}
  {project.section4?.image_url && (
    <div className="relative flex justify-center items-center">

      {/* Background Shape (Tailwind Only) */}
      <div
        className="
          absolute
          w-[320px] md:w-[500px]
          h-[300px] md:h-[450px]
          bg-no-repeat
          bg-contain
          bg-center
          bg-[url('https://irarealty.in/static/media/Welcome-To-Ira-background.3618cfed43a0d9e365dd.jpg')]
        "
      />

      {/* Main Image */}
      <img
        src={project.section4.image_url}
        alt="Elevate"
        className="relative z-10 w-[280px] md:w-[440px] rounded-xl shadow-lg"
      />
    </div>
  )}

</section>


      {/* ================= AMENITIES ================= */}
<section className="w-[90%] mx-auto py-20">
  <h2 className="text-5xl font-serif text-center text-[#2f2b7c] mb-16 tracking-wide">
    {project.section5?.title}
  </h2>

  <div className="grid md:grid-cols-[260px_1fr] shadow-lg overflow-hidden rounded-md">

    {/* LEFT SIDE MENU */}
    <div className="bg-[#f5f5f5] flex flex-col items-center justify-center py-16 px-6">
      {project.section5?.section_card?.category?.map(
        (cat: any, i: number) => (
          <button
            key={i}
            onClick={() => setActiveAmenity(i)}
            className={`text-lg mb-10 transition-all ${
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

    {/* RIGHT SIDE CONTENT */}
    <div className="bg-[#f4eae4] px-16 py-16">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-16 gap-y-12">

        {project.section5?.section_card?.category?.[activeAmenity]?.amenities?.map(
          (item: any, i: number) => (
            <div key={i} className="flex items-center gap-4">
              <img
                src={item.icon_url}
                alt={item.title}
                className="w-6 h-6 object-contain"
              />
              <span className="text-gray-700 text-[15px]">
                {item.title}
              </span>
            </div>
          )
        )}

      </div>
    </div>
  </div>
</section>

      {/* ================= SPECIFICATIONS ================= */}
      <section className="w-[92%] md:w-[85%] mx-auto py-16">

        <h2 className="text-3xl md:text-4xl font-serif text-center mb-12">
          {project.section6?.title}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {project.section6?.section_card?.map((item: any, i: number) => (
            <div key={i} className="text-center px-4">
              <img
                src={item.icon_url}
                className="w-16 h-16 mx-auto mb-4 object-contain"
                alt="icon"
              />
              <h4 className="font-semibold mb-2">{item.title}</h4>
              <div
                dangerouslySetInnerHTML={{ __html: item.description }}
                className="text-sm text-gray-600"
              />
            </div>
          ))}
        </div>

      </section>

    </main>
  );
}
