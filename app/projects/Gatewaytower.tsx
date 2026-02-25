
"use client";

import { useState, useEffect } from "react";

function AmenityItem({ icon, text }: any) {
  return (
    <div className="flex items-start gap-4 text-[15px] text-[#3f3f3f]">
      <img src={icon} alt={text} className="w-5 h-5 mt-1 object-contain" />
      <span>{text}</span>
    </div>
  );
}



export default function Gatewaytowerpage() {
  const [project, setProject] = useState<any>(null);
  const [current, setCurrent] = useState(0);
  const [active, setActive] = useState("property");

  /* ================= FETCH ================= */
  useEffect(() => {
    fetch("https://irarealty.in/cms/api/Project/getProjectDetail/gatewaytower")
      .then((res) => res.json())
      .then((data) => setProject(data?.projectdetail))
      .catch(console.error);
  }, []);

 


  /* ================= API SECTIONS ================= */
  const section1 = project?.section1 || [];
  const section2 = project?.section2 || {};
  const section3 = project?.section3 || {};
  const section4 = project?.section4 || {};

  const slides = section1.map((item: any) => item.largeimg_url);
  const slideCaptions = section1.map((item: any) => item.smalldescription);

  /* ================= AUTO SLIDER ================= */
    useEffect(() => {
    if (!slides?.length) return;

    const id = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(id);
  }, [slides]);
 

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

        {current === 0 && (
          <div className="absolute top-24 left-6 md:left-12 max-w-xl backdrop-blur-md bg-black/50 text-white p-8 rounded-xl">
            <h1 className="text-3xl font-serif mb-4">
              {section1[0]?.title}
            </h1>

            <p className="text-sm mb-4">
              {section1[0]?.small_description}
            </p>

            <div
              className="text-sm text-gray-200"
              dangerouslySetInnerHTML={{
                __html: section1[0]?.description || "",
              }}
            />
          </div>
        )}

        <div className="absolute bottom-0 left-0 w-full flex h-[52px]">
          <div className="bg-[#FFC107] w-[55%] flex items-center justify-center">
            {current + 1} / {slides.length}
          </div>

          <div className="flex-1 bg-white px-8 flex items-center text-sm">
            {slideCaptions[current]}
          </div>
        </div>
      </section>

      {/* ================= PROJECT HIGHLIGHTS ================= */}
      <section className="w-[92%] md:w-[85%] mx-auto py-24 text-center">
        <h2 className="text-4xl font-serif text-[#2f2b7c] mb-6">
          {section2?.title}
        </h2>

        <p>RERA NO: {section2?.rera_no}</p>

        <div className="flex justify-center my-6">
          <span className="bg-[#FFC107] text-white px-10 py-3 rounded-lg">
            {section2?.price}
          </span>
        </div>

        <div
          className="max-w-4xl mx-auto text-gray-600"
          dangerouslySetInnerHTML={{
            __html: section2?.description || "",
          }}
        />
      </section>

      {/* ================= HIGHLIGHTS GRID ================= */}
      <section className="w-[92%] md:w-[85%] mx-auto py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {section2?.section_card?.map((item: any, i: number) => (
            <div key={i} className="text-center">
              <img src={item.icon_url} className="w-16 h-16 mx-auto mb-4" />
              <p>{item.title}</p>
              <p className="text-[#8b6b2e]">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= PLANS (FIXED) ================= */}
      <section className="w-[92%] md:w-[85%] mx-auto py-20">
        <h2 className="text-4xl font-serif text-center mb-10">
          {section3?.title}
        </h2>

        <div className="grid md:grid-cols-[240px_1fr] gap-10">
          <div className="bg-[#FDE2D6] rounded-xl h-[500px] flex items-center justify-center">
            <button
              onClick={() => setActive("property")}
              className="text-sm"
            >
              Property
            </button>
          </div>

          {/* ✅ iframe from API */}
          <div className="h-[500px] rounded-xl overflow-hidden">
            {section3?.section_card?.[0]?.tab_iframe_url && (
              <iframe
                src={section3.section_card[0].tab_iframe_url}
                className="w-full h-full"
              />
            )}
          </div>
        </div>
      </section>

      {/* ================= SECTION 4 (OWN GLORY) ================= */}
      {section4?.title && (
  <section className="w-[92%] md:w-[85%] mx-auto py-24 grid md:grid-cols-2 gap-16 items-center">

    {/* LEFT SIDE */}
    <div>
      <h2 className="text-4xl font-serif text-[#2f2b7c] uppercase mb-6 leading-tight">
        {section4.title}
      </h2>

      <div
        className="text-sm text-gray-600 leading-7"
        dangerouslySetInnerHTML={{
          __html: section4.description || "",
        }}
      />
    </div>

    {/* RIGHT SIDE */}
    {section4.image_url && (
      <div className="relative flex justify-center items-center">

        {/* Beige Background Shape */}
        <div
          className="
            absolute
            w-[320px] md:w-[520px]
            h-[300px] md:h-[350px]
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
    )}

  </section>
)}

    </main>
  );
}
