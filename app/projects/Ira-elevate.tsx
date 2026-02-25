
"use client";

import { useState, useEffect } from "react";

function AmenityItem({ icon, text }) {
  return (
    <div className="flex items-start gap-4 text-[15px] text-[#3f3f3f]">
      <img src={icon} className="w-5 h-5 mt-1" />
      <span>{text}</span>
    </div>
  );
}

export default function ApartmentDetailPage() {
  /* ---------- STATES ---------- */
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [current, setCurrent] = useState(0);
  const [activeAmenity, setActiveAmenity] = useState(0);

  /* ---------- FETCH API ---------- */
  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch(
          "https://irarealty.in/cms/api/Project/getProjectDetail/elevate"
        );
        const json = await res.json();
        console.log("API RESPONSE:", json);
        setData(json.projectdetail);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  /* ---------- SAFE DATA ---------- */
  const section1 = data?.section1 || [];
  const section2 = data?.section2 || {};
  const section4 = data?.section4 || {};
  const section5 = data?.section5 || {};
  const section6 = data?.section6 || {};
  const section7 = data?.section7 || {};

  const slides = section1.map((s) => s.largeimg_url);

  /* ---------- AUTO SLIDER ---------- */
  useEffect(() => {
    if (!slides.length) return;

    const id = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(id);
  }, [slides.length]);

  /* ---------- LOADING AFTER ALL HOOKS ---------- */
if (loading || !data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <img
          src="https://irarealty.in/static/media/Loading.ee31ead273f784c48280.gif"
          alt="Loading..."
          className="w-24 md:w-32"
        />
      </div>
    );
  }

 return (
  <main className="bg-white">

    {/* ================= HERO ================= */}
    <section className="relative h-[80vh] md:h-screen overflow-hidden">
      {slides.map((img, i) => (
        <img
          key={i}
          src={img}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
            current === i ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      <div className="absolute top-20 md:top-32 left-6 md:left-16 max-w-lg backdrop-blur-md bg-black/50 text-white p-6 md:p-10 rounded-xl">
        <h1 className="text-3xl md:text-5xl font-serif mb-4">
          {section1?.[0]?.title}
        </h1>

        <div
          className="text-sm md:text-base leading-7"
          dangerouslySetInnerHTML={{
            __html: section1?.[0]?.description,
          }}
        />
      </div>
    </section>

    {/* ================= PROJECT HIGHLIGHTS ================= */}
    <section className="max-w-6xl mx-auto px-6 py-20 text-center">
      <h2 className="text-3xl md:text-5xl font-serif text-[#2f2b7c] mb-4">
        {section2?.title}
      </h2>

      <p className="text-gray-700 mb-4">
        RERA NO: {section2?.rera_no}
      </p>

      <p className="max-w-3xl mx-auto text-gray-600">
        {section2?.description}
      </p>

      {/* highlight cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mt-16">
        {section2?.section_card?.map((item, i) => (
          <div
            key={i}
            className="flex flex-col items-center text-center"
          >
            <img src={item.icon_url} className="w-16 mb-4" />
            <p className="text-gray-500">{item.title}</p>
            <p className="font-medium text-[#8b6b2e]">{item.description}</p>
          </div>
        ))}
      </div>
    </section>

    {/* ================= ELEVATE SECTION ================= */}
    <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-16 items-center">

  {/* LEFT SIDE */}
  <div>
    <h2 className="text-3xl md:text-4xl font-serif text-[#2f2b7c] uppercase mb-6 leading-tight">
      {section4?.title}
    </h2>

    <div
      className="text-gray-600 leading-7"
      dangerouslySetInnerHTML={{
        __html: section4?.description,
      }}
    />

    <div className="mt-8 flex flex-wrap gap-4">
      {section4?.section_card?.map((btn, i) => (
        <a
          key={i}
          href={btn.download_link}
          target="_blank"
          className="bg-[#2f2b7c] text-white px-6 py-3 rounded-md text-sm hover:bg-[#26226a] transition"
        >
          ⬇ {btn.download_title}
        </a>
      ))}
    </div>
  </div>

  {/* RIGHT SIDE WITH BACKGROUND SHAPE */}
  <div className="relative flex justify-center items-center">

    {/* Beige Background Shape */}
    <div
      className="
        absolute
        w-[320px] md:w-[420px]
        h-[300px] md:h-[350px]
        bg-no-repeat
        bg-[length:97%_100%]
        bg-[position:right_center]
        bg-[url('https://irarealty.in/static/media/Welcome-To-Ira-background.3618cfed43a0d9e365dd.jpg')]
      "
    />

    {/* Main Image */}
    <img
      src={section4?.image_url}
      className="relative z-10 w-full max-w-md md:max-w-[450px] h-[250] rounded-2xl shadow-xl"
      alt="section image"
    />

  </div>

</section>


   
    {/* ================= AMENITIES ================= */}
<section className="w-[92%] md:w-[85%] mx-auto py-16 md:py-24">
  <h2 className="text-3xl md:text-5xl font-serif text-[#2f2b7c] text-center mb-12 md:mb-20">
    {section5?.title || "AMENITIES"}
  </h2>

  <div className="grid md:grid-cols-[260px_1fr] gap-6 md:gap-12 items-start">

    {/* LEFT MENU */}
    <div className="border border-gray-200 bg-white shadow-sm rounded-lg overflow-hidden">

      {section5?.section_card?.category?.map((cat, i) => (
        <button
          key={i}
          onClick={() => setActiveAmenity(i)}
          className={`w-full text-left px-8 py-6 border-b last:border-none text-lg transition
          ${
            activeAmenity === i
              ? "text-[#2f2b7c] font-semibold bg-gray-50"
              : "text-gray-400 hover:text-[#2f2b7c]"
          }`}
        >
          {cat.title}
        </button>
      ))}
    </div>

    {/* RIGHT CONTENT BOX */}
    <div className="bg-[#F5EDE7] rounded-lg px-6 md:px-14 py-10 md:py-16">

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">

        {section5?.section_card?.category?.[activeAmenity]?.amenities?.map(
          (item, i) => (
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
    <section className="max-w-6xl mx-auto px-6 py-20">
      <h2 className="text-3xl md:text-4xl font-serif text-[#2f2b7c] text-center mb-16">
        {section6?.title}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-16">
        {section6?.section_card?.map((s, i) => (
          <div key={i} className="text-center">
            <img src={s.icon_url} className="w-16 mx-auto mb-4" />
            <h4 className="font-semibold mb-3">{s.title}</h4>
            <p className="text-sm text-gray-600 leading-6">
              {s.description}
            </p>
          </div>
        ))}
      </div>
    </section>

    {/* ================= LIVE PROGRESS ================= */}
<section className="py-16 md:py-24">
  <div className="relative bg-[#F5EDE7] max-w-6xl mx-auto rounded-3xl px-6 md:px-12 py-16 overflow-hidden">

    {/* background shape */}
    <div className="hidden md:block absolute right-0 top-0 bottom-0 w-[420px] bg-white/40 rounded-full blur-2xl"></div>

    <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">

      {/* LEFT CONTENT */}
      <div>
        <h2 className="text-3xl md:text-5xl font-serif text-[#2f2b7c] mb-6">
          {section7?.title}
        </h2>

        <p className="text-gray-700 leading-7 max-w-md mb-10">
          {section7?.description}
        </p>

        {/* LEGEND */}
        <div className="flex items-center gap-10 mb-10 text-sm">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
            <span>Plan</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-green-600"></span>
            <span>Finished</span>
          </div>
        </div>

        {/* PROGRESS BARS */}

        {/* Structures */}
        <div className="mb-8">
          <div className="flex justify-between text-sm mb-2">
            <span>Structures</span>
            <div className="flex gap-6">
              <span className="text-yellow-600">
                {section7?.str_plan}%
              </span>
              <span className="text-green-600">
                {section7?.str_finished}%
              </span>
            </div>
          </div>

          <div className="relative h-3 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="absolute left-0 top-0 h-full bg-yellow-400"
              style={{ width: `${section7?.str_plan}%` }}
            />
            <div
              className="absolute left-0 top-0 h-full bg-green-600"
              style={{ width: `${section7?.str_finished}%` }}
            />
          </div>
        </div>

        {/* Finishes */}
        <div className="mb-8">
          <div className="flex justify-between text-sm mb-2">
            <span>Finishes</span>
            <div className="flex gap-6">
              <span className="text-yellow-600">
                {section7?.fini_plan}%
              </span>
              <span className="text-green-600">
                {section7?.fini_finished}%
              </span>
            </div>
          </div>

          <div className="relative h-3 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="absolute left-0 top-0 h-full bg-yellow-400"
              style={{ width: `${section7?.fini_plan}%` }}
            />
            <div
              className="absolute left-0 top-0 h-full bg-green-600"
              style={{ width: `${section7?.fini_finished}%` }}
            />
          </div>
        </div>

        {/* Amenities */}
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span>Amenities</span>
            <div className="flex gap-6">
              <span className="text-yellow-600">
                {section7?.ame_plan}%
              </span>
              <span className="text-green-600">
                {section7?.ame_finished}%
              </span>
            </div>
          </div>

          <div className="relative h-3 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="absolute left-0 top-0 h-full bg-yellow-400"
              style={{ width: `${section7?.ame_plan}%` }}
            />
            <div
              className="absolute left-0 top-0 h-full bg-green-600"
              style={{ width: `${section7?.ame_finished}%` }}
            />
          </div>
        </div>
      </div>

      {/* RIGHT IMAGE CAROUSEL */}
      <div className="relative flex justify-center items-center">

        {/* IMAGE */}
        {section7?.gallery?.length > 0 && (
          <img
            src={section7.gallery[current]}
            className="w-full max-w-md h-[400px] object-cover rounded-xl shadow-lg"
          />
        )}

        {/* LEFT ARROW */}
        <button
          onClick={() =>
            setCurrent((prev) =>
              prev === 0 ? section7.gallery.length - 1 : prev - 1
            )
          }
          className="absolute left-2 md:left-4 w-10 h-10 flex items-center justify-center  text-white rounded-full hover:bg-black/50"
        >
          ‹
        </button>

        {/* RIGHT ARROW */}
        <button
          onClick={() =>
            setCurrent((prev) =>
              prev === section7.gallery.length - 1 ? 0 : prev + 1
            )
          }
          className="absolute right-2 md:right-4 w-10 h-10 flex items-center justify-center bg-black/30 text-white rounded-full hover:bg-black/50"
        >
          ›
        </button>
      </div>

    </div>
  </div>
</section>



  </main>
);
}