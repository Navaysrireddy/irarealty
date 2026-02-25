"use client";

import { useState, useEffect } from "react";

export default function Miracle({ project }: any) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activePlan, setActivePlan] = useState(0);
   const [activeAmenity, setActiveAmenity] = useState(0);
    const [progressIndex, setProgressIndex] = useState(0);
  

  if (!project) return null;

  const section1 = project.section1;
  const section2 = project.section2;
  const section3 = project.section3;
  const section4 = project.section4;
  const section5 = project.section5;
  const section6 = project.section6;
  const section7 = project.section7;

  /* ================= HERO SLIDER ================= */
  useEffect(() => {
    if (!section1?.length) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) =>
        prev + 1 >= section1.length ? 0 : prev + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [section1]);
  

  return (
    <main className="bg-white">

      {/* ================= HERO ================= */}
 {section1?.length > 0 && (
  <section className="relative h-screen overflow-hidden">

    {/* Background Slides */}
    {section1.map((item: any, i: number) => (
      <img
        key={i}
        src={item.largeimg_url}
        alt="hero"
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
          currentSlide === i ? "opacity-100" : "opacity-0"
        }`}
      />
    ))}

    {/* Overlay only for first slide */}
    {currentSlide === 0 && (
      <div className="absolute top-24 left-10 max-w-xl bg-black/60 p-8 rounded-xl text-white">
        <h1 className="text-3xl font-serif mb-3">
          {section1[0]?.title}
        </h1>

        <p className="mb-3">
          {section1[0]?.small_description}
        </p>

        <div
          dangerouslySetInnerHTML={{
            __html: section1[0]?.description,
          }}
        />
      </div>
    )}

    {/* Bottom Navigation Bar - ALWAYS VISIBLE */}
    <div className="absolute bottom-0 left-0 w-full flex h-[60px]">

      {/* Yellow Counter */}
      <div className="bg-[#FFC107] w-[45%] min-w-[260px] flex items-center justify-center gap-6 text-sm font-medium">

        <button
          onClick={() =>
            setCurrentSlide(
              currentSlide === 0
                ? section1.length - 1
                : currentSlide - 1
            )
          }
          className="text-lg"
        >
          ←
        </button>

        <span>
          {currentSlide + 1} / {section1.length}
        </span>

        <button
          onClick={() =>
            setCurrentSlide(
              currentSlide === section1.length - 1
                ? 0
                : currentSlide + 1
            )
          }
          className="text-lg"
        >
          →
        </button>

      </div>

      {/* White Location Bar */}
      <div className="flex-1 bg-white px-8 flex items-center text-sm text-gray-700">
        {section1[currentSlide]?.small_description}
      </div>

    </div>

  </section>
)}



      {/* ================= PROJECT HIGHLIGHTS ================= */}
      {section2 && (
        <section className="py-24 text-center w-[85%] mx-auto">
          <h2 className="text-4xl font-serif text-[#2f2b7c] mb-6">
            {section2.title}
          </h2>

          <p className="mb-4">
            RERA NO: {section2.rera_no}
          </p>

          <div className="flex justify-center mb-6">
            <span className="bg-yellow-400 text-white px-8 py-3 rounded-md">
              {section2.price}
            </span>
          </div>

          <div
            className="text-gray-600 text-sm"
            dangerouslySetInnerHTML={{
              __html: section2.description,
            }}
          />

          {/* Highlights Grid */}
          <div className="grid md:grid-cols-4 gap-12 mt-16 text-center">
            {section2.section_card?.map((item: any, i: number) => (
              <div key={i}>
                <img
                  src={item.icon_url}
                  className="w-16 h-16 mx-auto mb-4"
                />
                <p className="text-sm text-gray-500">
                  {item.title}
                </p>
                <p className="font-medium text-[#8b6b2e]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ================= PLANS ================= */}
   {section3 && (
  <section className="py-24">
    <div className="w-[90%] md:w-[85%] mx-auto">

      {/* Title */}
      <h2 className="text-4xl text-center font-serif mb-16">
        {section3.title}
      </h2>

      <div className="grid md:grid-cols-[260px_1fr] gap-10 items-start">

        {/* LEFT VERTICAL MENU */}
        <div className="bg-[#F4D0C1] rounded-2xl overflow-hidden">

          {section3.section_card?.map((plan: any, i: number) => {

            const iconSrc = plan.tab_icon?.startsWith("http")
              ? plan.tab_icon
              : `https://irarealty.in${plan.tab_icon}`;

            return (
              <div
                key={i}
                onClick={() => setActivePlan(i)}
                className={`flex flex-col items-center justify-center py-12 cursor-pointer transition border-b last:border-none ${
                  activePlan === i
                    ? "bg-[#E6B9A7]"
                    : "bg-[#F4D0C1]"
                }`}
              >
                {plan.tab_icon && (
                  <img
                    src={iconSrc}
                    alt="icon"
                    className="w-12 h-12 mb-4 object-contain"
                  />
                )}

                <p className="text-sm font-medium">
                  {plan.tab_title}
                </p>
              </div>
            );
          })}

        </div>

        {/* RIGHT CONTENT */}
        <div className="rounded-2xl overflow-hidden shadow-lg h-[520px] bg-gray-100">

          {section3.section_card?.[activePlan]?.tab_iframe_url && (() => {

            const url = section3.section_card[activePlan].tab_iframe_url;

            // If URL is image
            if (url.match(/\.(jpg|jpeg|png|webp)$/i)) {
              return (
                <img
                  src={url}
                  alt="plan"
                  className="w-full h-full object-cover"
                />
              );
            }

            // Otherwise render iframe (Azure showcase etc.)
            return (
              <iframe
                src={url}
                className="w-full h-full border-0"
                title="Plan Preview"
                allowFullScreen
              />
            );

          })()}

        </div>

      </div>

    </div>
  </section>
)}

{/* {================elevate ================= */}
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

    {/* RIGHT SIDE */}
    <div className="relative flex justify-center items-center">

      {/* Background Shape */}
      <div
        className="
          absolute
          w-[340px] md:w-[480px]
          h-[300px] md:h-[380px]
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
      {section5 && (
  <section className="py-24">
    <div className="w-[90%] md:w-[85%] mx-auto">

      <h2 className="text-4xl font-serif text-center mb-16">
        {section5.title}
      </h2>

      {/* Equal Width Grid */}
      <div className="grid md:grid-cols-[220px_1fr] gap-1 items-stretch">

        {/* LEFT CATEGORY MENU */}
        <div className="bg-grey rounded-xl p-10 flex flex-col justify-center gap-10 h-full">

          {section5.section_card?.category?.map(
            (cat: any, i: number) => (
              <button
                key={i}
                onClick={() => setActiveAmenity(i)}
                className={`text-lg tracking-wide transition ${
                  activeAmenity === i
                    ? "text-[#2f2b7c] font-semibold"
                    : "text-gray-500"
                }`}
              >
                {cat.title}
              </button>
            )
          )}

        </div>

        {/* RIGHT AMENITIES PANEL */}
        <div className="bg-[#F5E9E3] rounded-xl p-12 h-full flex items-center">

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 w-full">

            {section5.section_card?.category?.[
              activeAmenity
            ]?.amenities?.map(
              (amenity: any, j: number) => {

                const iconSrc = amenity.icon_url?.startsWith("http")
                  ? amenity.icon_url
                  : `https://irarealty.in${amenity.icon_url}`;

                return (
                  <div
                    key={j}
                    className="flex items-center gap-4"
                  >
                    {amenity.icon_url && (
                      <img
                        src={iconSrc}
                        alt="icon"
                        className="w-6 h-6 object-contain"
                      />
                    )}
                    <span className="text-sm">
                      {amenity.title}
                    </span>
                  </div>
                );
              }
            )}

          </div>

        </div>

      </div>

    </div>
  </section>
)}



      {/* ================= SPECIFICATIONS ================= */}
      {section6 && (
        <section className="py-24 w-[85%] mx-auto">
          <h2 className="text-4xl font-serif text-center mb-16">
            {section6.title}
          </h2>

          <div className="grid md:grid-cols-3 gap-12">
            {section6.section_card?.map((item: any, i: number) => (
              <div key={i} className="text-center">
                <img
                  src={item.icon_url}
                  className="w-16 h-16 mx-auto mb-4"
                />
                <h4 className="font-semibold mb-2">
                  {item.title}
                </h4>
                <div
                  className="text-sm text-gray-600"
                  dangerouslySetInnerHTML={{
                    __html: item.description,
                  }}
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ================= LIVE PROGRESS ================= */}
      {section7 && (
  <section className="py-20">
    <div className="w-[90%] md:w-[80%] mx-auto bg-[#FBF3EE] rounded-2xl py-16 px-6 md:px-12">

      <div className="grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT SIDE */}
        <div>

          <h2 className="text-3xl md:text-4xl font-serif text-[#2f2b7c] mb-6">
            {section7.title}
          </h2>

          {section7.description && (
            <p className="text-gray-600 mb-8">
              {section7.description}
            </p>
          )}

          {/* Legend */}
          <div className="flex items-center gap-8 mb-10 text-sm">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-[#F6B500] rounded-full"></span>
              Plan
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-green-600 rounded-full"></span>
              Finished
            </div>
          </div>

          {/* Progress Bars */}
          {[
            {
              title: "Structures",
              plan: section7.str_plan,
              finished: section7.str_finished,
            },
            {
              title: "Finishes",
              plan: section7.fini_plan,
              finished: section7.fini_finished,
            },
            {
              title: "Amenities",
              plan: section7.ame_plan,
              finished: section7.ame_finished,
            },
          ].map((item, i) => (
            <div key={i} className="mb-8">

              <div className="flex justify-between mb-2">
                <p className="font-medium">{item.title}</p>

                <div className="flex gap-4 text-sm">
                  <span className="text-[#F6B500] font-medium">
                    {item.plan}%
                  </span>
                  <span className="text-green-600 font-medium">
                    {item.finished}%
                  </span>
                </div>
              </div>

              <div className="w-full h-3 bg-white rounded-full relative overflow-hidden">
                <div
                  className="absolute left-0 top-0 h-full bg-[#F6B500] transition-all duration-700"
                  style={{ width: `${item.plan}%` }}
                />
                <div
                  className="absolute left-0 top-0 h-full bg-green-600 transition-all duration-700"
                  style={{ width: `${item.finished}%` }}
                />
              </div>

            </div>
          ))}

        </div>

        {/* RIGHT SIDE - IMAGE CAROUSEL */}
        <div className="relative rounded-2xl overflow-hidden shadow-lg">

          {section7.gallery?.length > 0 && (
            <>
              <img
                src={section7.gallery[progressIndex]}
                alt="Live Progress"
                className="w-full h-[300px] md:h-[420px] object-cover transition-all duration-500"
              />

              {/* Left Arrow */}
              <button
                onClick={() =>
                  setProgressIndex(
                    progressIndex === 0
                      ? section7.gallery.length - 1
                      : progressIndex - 1
                  )
                }
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-3 rounded-full shadow"
              >
                ◀
              </button>

              {/* Right Arrow */}
              <button
                onClick={() =>
                  setProgressIndex(
                    progressIndex === section7.gallery.length - 1
                      ? 0
                      : progressIndex + 1
                  )
                }
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-3 rounded-full shadow"
              >
                ▶
              </button>
            </>
          )}

        </div>

      </div>

    </div>
  </section>
)}



    </main>
  );
}
