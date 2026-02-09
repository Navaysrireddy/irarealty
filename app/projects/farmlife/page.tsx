"use client";

import { useState, useEffect } from "react";

/* -------- PROJECT HIGHLIGHT ITEM ---------- */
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
        className="w-16 h-16 md:w-20 md:h-20 object-contain mb-4 mix-blend-multiply"
      />
      <p className="text-xs md:text-sm text-gray-500 mb-1">{title}</p>
      <p className="text-xs md:text-sm font-medium text-[#8b6b2e]">{value}</p>
    </div>
  );
}

export default function Farmlife() {
  /* ---------- HERO SLIDER ---------- */
  const slides = [
    "/assets/690e0094095c6ede03d878852bf3a59f.jpg",
    "/assets/de86d8cc2c85b72ea039fa71c95687a7.jpg",
    "/assets/6e6a99306db8e252e2e74077605719b9.jpg",
    "/assets/47322a2e9b8cffcab061eeca49111747.jpg",
  ];

  const captions = [
    "Just 2hrs away from Hyderabad.",
    "New Age Farming",
    "Respect the Nature",
    "Passionate Farming",
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setCurrent((p) => (p + 1) % slides.length),
      3000
    );
    return () => clearInterval(id);
  }, []);

  return (
    <main className="bg-white">

      {/* ================= HERO ================= */}
      <section className="relative h-[100vh] overflow-hidden">
        {slides.map((img, i) => (
          <img
            key={i}
            src={img}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
              current === i ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        {/* HERO OVERLAY */}
        {current === 0 && (
          <div className="absolute top-20 left-4 md:top-24 md:left-12 w-[90%] sm:w-[420px] backdrop-blur-md bg-black/55 text-white rounded-xl px-6 py-5 md:px-8 md:py-6">
            <h1 className="text-[20px] md:text-[22px] font-serif mb-3 tracking-wide">
              IRA FARM LIFE
            </h1>
            <p className="text-xs md:text-sm leading-6 text-gray-200">
              IRA Farm Life is an opportunity to invest in fertile agricultural
              land. The land is managed with the help of farmhands.
            </p>
          </div>
        )}

        {/* SLIDER STRIP */}
        <div className="absolute bottom-0 left-0 w-full flex h-[50px] text-xs md:text-sm">
          <div className="bg-[#FFC107] w-[65%] min-w-[220px] flex items-center justify-center md:pl-24 gap-4 font-medium">
            <span>←</span>
            <span>{current + 1} / {slides.length}</span>
            <span>→</span>
          </div>

          <div className="flex-1 bg-white px-4 flex items-center text-gray-700 truncate">
            {captions[current]}
          </div>
        </div>
      </section>

      {/* ================= PROJECT HIGHLIGHTS ================= */}
      <section className="w-[92%] md:w-[65%] mx-auto py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-serif text-[#2f2b7c] mb-4">
          PROJECT HIGHLIGHTS
        </h2>

        <p className="text-sm mb-6">RERA NO: NOT APPLICABLE</p>

        <div className="inline-block bg-[#FFC107] text-white px-10 py-2 rounded-lg mb-10 text-sm font-medium">
          12L Per Acre
        </div>

        <p className="max-w-4xl mx-auto text-gray-600 text-sm leading-7 mb-16">
          IRA Farm Life is building an active Agro-community to reinvent a
          sustainable rural life in a corporate setting.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-y-16 gap-x-8">
          <HighlightItem icon="/icons/large-icon1.jpg" title="Total Land" value="556 acres" />
          <HighlightItem icon="/icons/large-icon2.jpg" title="ABC" value="Agriculture Business Center" />
          <HighlightItem icon="/icons/large-icon3.jpg" title="Community" value="Gated & Secured" />
          <HighlightItem icon="/icons/large-icon4.jpg" title="Support" value="Community Farming" />
          <HighlightItem icon="/icons/large-icon5.jpg" title="Clubhouse" value="Gym, Pool, Rooms" />
          <HighlightItem icon="/icons/large-icon6.jpg" title="Access" value="Road & Fencing" />
          <HighlightItem icon="/icons/large-icon7.jpg" title="Title" value="Clear Land Title" />
          <HighlightItem icon="/icons/large-icon8.jpg" title="Farming" value="Organic & Natural" />
        </div>
      </section>

      {/* ================= PLANS ================= */}
      <section className="w-[92%] md:w-[85%] mx-auto py-20">
        <h2 className="text-3xl md:text-4xl font-serif text-[#2f2b7c] text-center mb-12">
          PLANS
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-8">

          {/* LEFT */}
          <div className="rounded-2xl border border-[#E5E5E5] overflow-hidden">
            <div className="h-[120px] md:h-[150px] flex flex-col items-center justify-center gap-3 bg-[#f7cbb0]">
              <img src="/icons/plan-Property-icon.png" className="w-9 h-9" />
              <span className="text-sm font-medium">Site Plan</span>
            </div>

            <div className="h-[120px] md:h-[150px] flex flex-col items-center justify-center gap-3 bg-[#f7dac8]">
              <img src="/icons/plan-Location-icon.png" className="w-9 h-9" />
              <span className="text-sm font-medium">Location</span>
            </div>
          </div>

          {/* RIGHT */}
          <div className="bg-[#E5E5E5] rounded-2xl flex items-center justify-center min-h-[220px] md:min-h-[300px]">
            <img
              src="/assets/site-plan.jpg"
              className="max-h-[200px] md:max-h-[260px] object-contain"
            />
          </div>
        </div>
      </section>

      {/* ================= ELEVATE ================= */}
      <section className="w-[92%] md:w-[70%] mx-auto py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-serif text-[#2f2b7c] mb-6">
            ADD A NEW DIMENSION<br /> TO FARMING!
          </h2>

          <p className="text-sm text-gray-600 leading-7 max-w-xl">
            Own a piece of the earth to call your own at Farm Life.
          </p>
        </div>

        <div className="relative flex justify-center items-center">
          <div
            className="absolute w-[320px] md:w-[500px] h-[300px] md:h-[450px] bg-no-repeat bg-contain bg-center"
            style={{
              backgroundImage:
                "url('https://irarealty.in/static/media/Welcome-To-Ira-background.3618cfed43a0d9e365dd.jpg')",
            }}
          />
          <img
            src="/assets/3e38991fc57c83b9dbabf62ee7fbe540.png"
            className="relative z-10 w-[280px] md:w-[440px] rounded-xl"
          />
        </div>
      </section>

    </main>
  );
}
