
"use client";

import { useState, useEffect } from "react";

export default function Aspiration({ project }: any) {
  const [current, setCurrent] = useState(0);
  const [currentProgress, setCurrentProgress] = useState(0);
  const [activePlan, setActivePlan] = useState(0);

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


  const section1 = project.section1;
  const section2 = project.section2;
  const section3 = project.section3;
  const section4 = project.section4;
  const section5 = project.section5;
  const section6 = project.section6;
  const section7 = project.section7;

  /* ================= HERO AUTO SLIDER ================= */
  useEffect(() => {
    if (!section1?.length) return;

    const id = setInterval(() => {
      setCurrent((prev) =>
        prev + 1 >= section1.length ? 0 : prev + 1
      );
    }, 3000);

    return () => clearInterval(id);
  }, [section1]);

  /* ================= PROGRESS BAR COMPONENT ================= */
function ProgressBar({ title, plan, finished }) {
  return (
    <div className="mb-8">
      <div className="flex justify-between text-sm mb-2">
        <span>{title}</span>

        <div className="flex gap-6">
          <span className="text-yellow-600">{plan}%</span>
          <span className="text-green-600">{finished}%</span>
        </div>
      </div>

      <div className="relative h-3 bg-gray-200 rounded-full overflow-hidden">
        {/* PLAN */}
        <div
          className="absolute left-0 top-0 h-full bg-yellow-400"
          style={{ width: `${plan}%` }}
        />

        {/* FINISHED */}
        <div
          className="absolute left-0 top-0 h-full bg-green-600"
          style={{ width: `${finished}%` }}
        />
      </div>
    </div>
  );
}

  return (
    <main className="bg-white">

      {/* ================= HERO ================= */}
     {section1?.length > 0 && (
  <section className="relative h-screen overflow-hidden">

    {/* Slides */}
    {section1.map((item: any, i: number) => (
      <img
        key={i}
        src={item.largeimg_url}
        alt="slide"
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
          current === i ? "opacity-100" : "opacity-0"
        }`}
      />
    ))}

    {/* ✅ TEXT ONLY FOR SLIDE 1 */}
    {current === 0 && (
      <div className="absolute top-24 left-6 md:left-12 max-w-xl backdrop-blur-md bg-black/50 text-white p-8 rounded-xl">
        <h1 className="text-3xl font-serif mb-4">
          {section1[0]?.title}
        </h1>

        <p className="text-sm mb-4">
          {section1[0]?.small_description}
        </p>

        <div
          className="text-sm leading-7 text-gray-200 mb-6"
          dangerouslySetInnerHTML={{
            __html: section1[0]?.description,
          }}
        />
      </div>
    )}

    {/* Bottom Bar (All Slides) */}
    <div className="absolute bottom-0 left-0 w-full flex h-[52px]">

      {/* Yellow Counter */}
      <div className="bg-[#FFC107] w-[55%] min-w-[260px] flex items-center justify-center gap-4 text-sm font-medium">

        <button
          onClick={() =>
            setCurrent(
              current === 0 ? section1.length - 1 : current - 1
            )
          }
        >
          ←
        </button>

        <span>
          {current + 1} / {section1.length}
        </span>

        <button
          onClick={() =>
            setCurrent(
              current === section1.length - 1 ? 0 : current + 1
            )
          }
        >
          →
        </button>

      </div>

      {/* White Location Bar */}
      <div className="flex-1 bg-white px-8 flex items-center text-sm text-gray-700">
        {section1[current]?.small_description}
      </div>

    </div>

  </section>
)}



      {/* ================= PROJECT HIGHLIGHTS ================= */}
      {section2 && (
        <section className="w-[92%] md:w-[85%] mx-auto py-24 text-center">
          <h2 className="text-4xl font-serif text-[#2f2b7c] mb-6">
            {section2.title}
          </h2>

          <p className="text-sm font-medium text-gray-800 mb-6">
            RERA NO: {section2.rera_no}
          </p>

          <div className="flex justify-center mb-8">
            <span className="bg-[#FFC107] text-white px-10 py-3 rounded-lg text-sm font-semibold">
              {section2.price}
            </span>
          </div>

          <div
            className="max-w-4xl mx-auto text-gray-600 text-sm leading-7"
            dangerouslySetInnerHTML={{
              __html: section2.description,
            }}
          />
        </section>
      )}

      {/* ================= PROJECT HIGHLIGHTS GRID ================= */}
      {section2?.section_card && (
        <section className="py-20 bg-white">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-20 gap-x-10">
            {section2.section_card.map((item: any, i: number) => (
              <div key={i} className="text-center">
                <img
                  src={item.icon_url}
                  className="w-20 h-20 object-contain mx-auto mb-5"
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
      )}

      {/* ================= PLANS ================= */}
{section3 && (
  <section className="w-[92%] md:w-[85%] mx-auto py-24">
    <h2 className="text-4xl font-serif text-[#2E3192] text-center mb-16">
      {section3.title}
    </h2>

    <div className="grid md:grid-cols-[240px_1fr] gap-10">

      {/* LEFT MENU */}
      <div className="bg-[#E6B9A7] rounded-xl overflow-hidden">

        {section3.section_card?.map((plan: any, i: number) => {

          // ✅ FIXED ICON FIELD
          const iconSrc = plan.tab_icon?.startsWith("http")
            ? plan.tab_icon
            : `https://irarealty.in${plan.tab_icon}`;

          return (
            <button
              key={i}
              onClick={() => setActivePlan(i)}
              className={`w-full py-10 border-b last:border-none flex flex-col items-center transition ${
                activePlan === i
                  ? "bg-[#E6B9A7]"
                  : "bg-[#F4D0C1]"
              }`}
            >
              <img
                src={iconSrc}
                alt="icon"
                className="w-12 h-12 object-contain mb-4"
              />

              <p className="text-sm">{plan.tab_title}</p>
            </button>
          );
        })}
      </div>

      {/* RIGHT CONTENT */}
      <div className="bg-gray-100 rounded-xl flex items-center justify-center min-h-[420px] p-6 overflow-hidden">

        {section3.section_card?.[activePlan]?.tab_iframe_url && (() => {

          const rawUrl = section3.section_card[activePlan].tab_iframe_url;

          const fullUrl = rawUrl.startsWith("http")
            ? rawUrl
            : `https://irarealty.in${rawUrl}`;

          // ✅ If image file → render image
          if (fullUrl.match(/\.(jpg|jpeg|png|webp|gif)$/i)) {
            return (
              <img
                src={fullUrl}
                className="w-full rounded-xl object-contain"
                alt="plan preview"
              />
            );
          }

          // ✅ If website link → render iframe
          return (
            <iframe
              src={fullUrl}
              className="w-full h-[500px] rounded-xl border-0"
              title="Plan Preview"
              allowFullScreen
            />
          );

        })()}

      </div>

    </div>
  </section>
)}

{/* {================= ELEVATE ================= */}
{project.sectionX && (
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
        {project.sectionX?.title}
      </h2>

      <div
        dangerouslySetInnerHTML={{
          __html: project.sectionX?.description,
        }}
        className="text-gray-600 text-base leading-7 mb-8"
      />

      {/* BUTTONS */}
      <div className="flex flex-wrap gap-4">

        {project.sectionX?.masterplan_url && (
          <a
            href={project.sectionX.masterplan_url}
            target="_blank"
            className="bg-[#2f2b7c] text-white px-6 py-3 rounded-md text-sm flex items-center gap-2 hover:bg-[#26226a] transition"
          >
            ⬇ Download Master Plan
          </a>
        )}

        {project.sectionX?.redirect_url && (
          <a
            href={project.sectionX.redirect_url}
            target="_blank"
            className="bg-[#2f2b7c] text-white px-6 py-3 rounded-md text-sm flex items-center gap-2 hover:bg-[#26226a] transition"
          >
            ⬇ Download Brochure
          </a>
        )}

      </div>
    </div>

    {/* RIGHT SIDE IMAGE + BACKGROUND SHAPE */}
    <div className="relative flex justify-center items-center">

      {/* Background Shape */}
      <div
        className="
          absolute
          w-[340px] md:w-[550px]
          h-[300px] md:h-[450px]
          bg-no-repeat
          bg-[length:97%_100%]
          bg-[position:right_center]
          bg-[url('https://irarealty.in/static/media/Welcome-To-Ira-background.3618cfed43a0d9e365dd.jpg')]
        "
      />

      {/* Main Image */}
      <img
        src={
          project.sectionX?.image_url?.startsWith("http")
            ? project.sectionX.image_url
            : `https://irarealty.in${project.sectionX?.image_url}`
        }
        alt="Project"
        className="relative z-10 w-full md:w-[480px] rounded-2xl shadow-xl"
      />

    </div>

  </section>
)}


      {/* ================= AMENITIES ================= */}
{section5 && (
  <section className="w-[92%] md:w-[85%] mx-auto py-24">
    <h2 className="text-4xl font-serif text-[#2f2b7c] text-center mb-20">
      {section5.title}
    </h2>

    <div className="grid md:grid-cols-[260px_1fr] gap-10">

      {/* LEFT CATEGORY MENU */}
      <div className="border border-gray-200 rounded-lg overflow-hidden shadow-sm">
        {section5.section_card?.category?.map(
          (cat: any, i: number) => (
            <button
              key={i}
              onClick={() => setActivePlan(i)}
              className={`w-full text-left px-8 py-6 border-b last:border-none
              ${
                activePlan === i
                  ? "text-[#2f2b7c] font-semibold bg-gray-50"
                  : "text-gray-400"
              }`}
            >
              {cat.title}
            </button>
          )
        )}
      </div>

      {/* RIGHT CONTENT */}
      <div className="bg-[#F5EDE7] rounded-lg px-14 py-16">
        <div className="grid md:grid-cols-3 gap-10">
          {section5.section_card?.category?.[
            activePlan
          ]?.amenities?.map((item: any, i: number) => (
            <div key={i} className="flex items-center gap-3">
              <img src={item.icon_url} className="w-6" />
              <span>{item.title}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
)}

      {/* ================= SPECIFICATIONS ================= */}
      {section6 && (
        <section className="w-[92%] md:w-[85%] mx-auto py-28">
          <h2 className="text-4xl font-serif text-center mb-20">
            {section6.title}
          </h2>

          <div className="grid md:grid-cols-3 gap-12">
            {section6.section_card.map((item: any, i: number) => (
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
  <section className="py-24">
    <div className="relative bg-[#F5EDE7] max-w-6xl mx-auto rounded-3xl px-12 py-20">

      <div className="grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT CONTENT */}
        <div>
          <h2 className="text-4xl font-serif text-[#2f2b7c] mb-6">
            {section7.title}
          </h2>

          <p className="text-gray-700 mb-10">
            {section7.description}
          </p>

          {/* LEGEND */}
          <div className="flex gap-10 mb-10 text-sm">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
              Plan
            </div>

            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-green-600"></span>
              Finished
            </div>
          </div>

          {/* STRUCTURES */}
          <ProgressBar
            title="Structures"
            plan={section7.str_plan}
            finished={section7.str_finished}
          />

          <ProgressBar
            title="Finishes"
            plan={section7.fini_plan}
            finished={section7.fini_finished}
          />

          <ProgressBar
            title="Amenities"
            plan={section7.ame_plan}
            finished={section7.ame_finished}
          />
        </div>

        {/* RIGHT IMAGE CAROUSEL */}
        <div className="relative">
          <img
            src={section7.gallery[currentProgress]}
            className="rounded-xl w-full h-[420px] object-cover"
          />

          {/* LEFT */}
          <button
            onClick={() =>
              setCurrentProgress((prev) =>
                prev === 0
                  ? section7.gallery.length - 1
                  : prev - 1
              )
            }
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/30 text-white w-10 h-10 rounded-full"
          >
            ‹
          </button>

          {/* RIGHT */}
          <button
            onClick={() =>
              setCurrentProgress((prev) =>
                prev === section7.gallery.length - 1
                  ? 0
                  : prev + 1
              )
            }
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/30 text-white w-10 h-10 rounded-full"
          >
            ›
          </button>
        </div>
      </div>
    </div>
  </section>
)}



    </main>
  );
}
function ProgressBar({ title, plan, finished }: any) {
  return (
    <div className="mb-8">
      <div className="flex justify-between text-sm mb-2">
        <span>{title}</span>
        <div className="flex gap-6">
          <span className="text-yellow-600">{plan}%</span>
          <span className="text-green-600">{finished}%</span>
        </div>
      </div>

      <div className="relative h-3 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="absolute left-0 top-0 h-full bg-yellow-400"
          style={{ width: `${plan}%` }}
        />
        <div
          className="absolute left-0 top-0 h-full bg-green-600"
          style={{ width: `${finished}%` }}
        />
      </div>
    </div>
  );
}


