"use client";

import { useState, useEffect } from "react";

function HighlightItem({
  icon,
  title,
  value,
}: {
  icon: string;
  title: string;
  value: string;
}) {
  return (
    <div className="flex flex-col items-center text-center">
      <img
        src={icon}
        className="w-20 h-20 object-contain mb-5 mix-blend-multiply"
        alt={title}
      />
      <p className="text-sm text-gray-500 mb-1">{title}</p>
      <p className="text-sm font-medium text-[#8b6b2e]">{value}</p>
    </div>
  );
}

export default function Iraurbanranch() {
  const [project, setProject] = useState<any>(null);
  const [current, setCurrent] = useState(0);
  const [loading, setLoading] = useState(true);

  /* ================= FETCH ================= */
  useEffect(() => {
    fetch(
      "https://irarealty.in/cms/api/Project/getProjectDetail/ira-urban-ranch"
    )
      .then((res) => res.json())
      .then((data) => setProject(data?.projectdetail))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  /* ================= SAFE EXTRACTION ================= */
  const section1 = project?.section1 || [];
  const section2 = project?.section2 || {};
  const section4 = project?.section4 || {};

  const slides = section1.map((item: any) => item.largeimg_url);
  const slideCaptions = section1.map(
    (item: any) => item.small_description
  );

  /* ================= AUTO SLIDER ================= */
  useEffect(() => {
    if (!slides?.length) return;

    const id = setInterval(
      () => setCurrent((p) => (p + 1) % slides.length),
      3000
    );

    return () => clearInterval(id);
  }, [slides]);

  /* ✅ LOADING AFTER HOOKS */
  if (loading) {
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

  if (!project) return null;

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
            alt="slide"
          />
        ))}

        <div className="absolute bottom-0 left-0 w-full flex h-[52px]">
          <div className="bg-[#FFC107] w-[55%] min-w-[260px] flex items-center justify-center gap-4 text-sm font-medium">
            ← {current + 1} / {slides.length} →
          </div>
          <div className="flex-1 bg-white px-8 flex items-center text-sm text-gray-700">
            {slideCaptions[current]}
          </div>
        </div>
      </section>

      {/* ================= PROJECT HIGHLIGHTS ================= */}
      <section className="w-[92%] md:w-[85%] mx-auto py-24 text-center">
        <h2 className="text-4xl md:text-5xl font-serif text-[#2f2b7c] tracking-wide mb-6">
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

        <p
          className="max-w-4xl mx-auto text-gray-600 text-sm leading-7 mb-20"
          dangerouslySetInnerHTML={{
            __html: section2.description || "",
          }}
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-20 gap-x-10">
          {section2.section_card?.map((item: any, i: number) => (
            <HighlightItem
              key={i}
              icon={item.icon_url}
              title={item.title}
              value={item.description}
            />
          ))}
        </div>
      </section>

      {/* ================= EXPERIENCE ================= */}
      <section className="w-[92%] md:w-[85%] mx-auto py-12 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-5xl font-serif text-[#2f2b7c] mb-6 leading-tight">
            {section4.title}
          </h2>

          <p
            className="text-sm text-gray-600 mb-6 leading-7 max-w-xl"
            dangerouslySetInnerHTML={{
              __html: section4.description || "",
            }}
          />

          {section4.section_card?.[0]?.download_link && (
            <a
              href={section4.section_card[0].download_link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#2f2b7c] text-white px-6 py-3 rounded-md text-sm hover:opacity-90 transition"
            >
              ↓ {section4.section_card[0].download_title}
            </a>
          )}
        </div>

        <div className="relative flex justify-center md:justify-end">
            {/* Background shape */}
            <div
              className="absolute w-[520px] md:w-[680px] h-[400px] md:h-[320px] bg-no-repeat bg-[length:97%_100%] bg-[position:right_center]"
              style={{
                backgroundImage:
                  "url('https://irarealty.in/static/media/Welcome-To-Ira-background.3618cfed43a0d9e365dd.jpg')",
              }}
            />

            {section4?.image_url && (
              <img
                src={section4.image_url}
                alt="Experience"
                className="relative z-10 w-[480px] rounded-xl shadow-lg -translate-y-10 mr-30"
              />
            )}
          </div>
      </section>
    </main>
  );
}
