"use client";

import { useState, useEffect, useRef } from "react";

type Section1Item = {
  order: string;
  largeimg_url: string;
  smalldescription: string;
  title?: string;
  description?: string;
};

type HighlightCard = {
  icon_url: string;
  title: string;
  description: string;
};

type PlanTab = {
  tab_title: string;
  tab_icon: string;
  tab_iframe_url: string;
};

type ProjectData = {
  section1: Section1Item[];
  section2: {
    title: string;
    rera_no: string;
    price: string;
    description: string;
    section_card: HighlightCard[];
  };
  section3: {
    title: string;
    section_card: PlanTab[];
  };
  section4: {
    title: string;
    description: string;
    image_url: string;
  };
};




/* -------- PROJECT HIGHLIGHT ITEM ---------- */
function HighlightItem({ icon, title, value }: { icon: string; title: string; value: string }) {
  return (
   <div className="flex items-start gap-4 text-left sm:flex-col sm:items-center sm:text-center">
      {/* ICON */}
      <img
        src={icon}
        className="w-14 h-14 md:w-20 md:h-20 object-contain mix-blend-multiply flex-shrink-0"
        alt={title}
      />

      {/* TEXT */}
      <div>
        <p className="text-ms md:text-sm text-gray-500 mb-3">{title}</p>
        <p className="text-ms md:text-ms font-medium text-[#8b6b2e]">
          {value}
        </p>
      </div>
    </div>
  );
}

export default function Farmlife() {
  const [data, setData] = useState<ProjectData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [current, setCurrent] = useState(0);
 const [farmCategory, setFarmCategory] = useState<any>(null);

const hasFetched = useRef(false);

    /* ================= POST: GET EXTENSION KEY ================= */
  async function getExtensionKey() {
    try {
      const res = await fetch(
        "https://extensions.aitopia.ai/extensions/app/get_key",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
           
            app_id: "YOUR_APP_ID",
            app_secret: "YOUR_APP_SECRET",
          }),
        }
      );

      const data = await res.json();
      console.log("EXTENSION KEY:", data);
      return data;
    } catch (err) {
      console.error("GET KEY ERROR:", err);
      return null;
    }
  }

useEffect(() => {
  if (hasFetched.current) return;
  hasFetched.current = true;

  const fetchAllData = async () => {
    try {
      const [farmLifeRes, farmRes, keyRes] = await Promise.all([
        fetch(
          "https://irarealty.in/cms/api/Project/getProjectDetail/farmlife"
        ),
        fetch(
          "https://irarealty.in/cms/api/Project/getCategoryDetail/farm"
        ),
        getExtensionKey(),
      ]);

      const farmLifeJson = await farmLifeRes.json();
      const farmJson = await farmRes.json();

      console.log("EXT KEY RESPONSE:", keyRes);

      if (farmLifeJson.status === "success") {
        setData(farmLifeJson.projectdetail);
      }

      setFarmCategory(farmJson?.category_detail);
    } catch (err) {
      console.error("API ERROR:", err);
      setError("Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  fetchAllData();
}, []);


  // Auto-rotate hero slider
  useEffect(() => {
    if (!data?.section1?.length) return;
    const id = setInterval(() => {
      setCurrent((p) => (p + 1) % data.section1.length);
    }, 3000);
    return () => clearInterval(id);
  }, [data?.section1?.length]);

 

  if (error) {
    return (
      <main className="min-h-screen bg-white flex items-center justify-center">
        <p className="text-red-500">Error: {error}</p>
      </main>
    );
  }

  if (!data) return null;

  const { section1, section2, section3, section4 } = data;

  const slides = section1.map((item) => item.largeimg_url);
  const captions = section1.map((item) => item.smalldescription || "");
  const heroTitle = section1[0]?.title || "IRA FARM LIFE";
  const heroDesc = section1[0]?.description || "";

  return (
    <main className=" bg-white ">
      {/* ================= HERO ================= */}
      <section className="relative h-[100vh] overflow-hidden">
        {slides.map((img, i) => (
          <img
            key={i}
            src={img}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
              current === i ? "opacity-100" : "opacity-0"
            }`}
            alt={`Slide ${i + 1}`}
          />
        ))}

        {/* HERO OVERLAY — only on first slide */}
        {current === 0 && (
          <div className="absolute top-20 left-4 md:top-24 md:left-12 w-[90%] sm:w-[420px] backdrop-blur-md bg-black/55 text-white rounded-xl px-6 py-5 md:px-8 md:py-6">
            <h1 className="text-[20px] md:text-[22px] font-serif mb-3 tracking-wide">
              {heroTitle}
            </h1>
            <p className="text-ms md:text-sm leading-6 text-gray-200">{heroDesc}</p>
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
          {section2.title}
        </h2>
        <p className="text-sm mb-6">RERA NO: {section2.rera_no}</p>
        <div className="inline-block bg-[#FFC107] text-white px-10 py-2 rounded-lg mb-10 text-sm font-medium">
          {section2.price}
        </div>
        <p
          className="max-w-4xl mx-auto text-gray-600 text-sm leading-7 mb-16"
          dangerouslySetInnerHTML={{ __html: section2.description }}
        />
        <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-y-16 md:gap-y-16 gap-x-8">
          {section2.section_card.map((item, idx) => (
            <HighlightItem
              key={idx}
              icon={item.icon_url}
              title={item.title}
              value={item.description}
            />
          ))}
          
        </div>
      </section>

      {/* ================= PLANS ================= */}
      <section className="w-[92%] md:w-[85%] mx-auto py-7">
        <h2 className="text-3xl md:text-5xl font-serif text-[#2f2b7c] text-center mb-7 md:mb-10">
          {section3.title}
        </h2>
        <div className="grid grid-cols-0 md:grid-cols-[240px_1fr] gap-8">
          {/* LEFT TABS */}
        <div className=" border-[#E5E5E5] grid grid-cols-2 md:grid-cols-1 gap-4 md:gap-0">

            {section3.section_card.map((plan, idx) => (
              <div
                key={idx}
                className={`h-[140px] md:h-[180px] flex flex-col items-center justify-center gap-3 ${
                  idx === 0 ? "bg-[#f7cbb0]" : "bg-[#f7dac8]"
                }`}
              >
                <img src={plan.tab_icon} className="w-9 h-9" alt={plan.tab_title} />
                <span className="text-sm font-medium">{plan.tab_title}</span>
              </div>
            ))}
          </div>

          {/* RIGHT IMAGE */}
      <div className="hidden md:flex bg-[#E5E5E5] rounded items-center justify-center md:min-h-[300px]">

            {section3.section_card[0]?.tab_iframe_url ? (
              <img
                src={section3.section_card[0].tab_iframe_url}
                className=" md:max-h-[260px] object-contain"
                alt="Plan"
              />
            ) : (
              <span>No plan available</span>
            )}
          </div>
        </div>
      </section>

      {/* ================= ELEVATE ================= */}
   <section className="w-[92%] md:w-[70%] mx-auto py-18 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
  
  {/* LEFT */}
  <div>
    <h2 className="
      font-serif
      text-2xl md:text-4xl
      tracking-[0.08em]
      leading-tight
      text-[#2f2b7c]
      uppercase
     -mt-4 md:-mt-10
    ">
      {section4.title}
    </h2>

    <p className="text-sm text-gray-600 leading-7 max-w-xl">
      {section4.description}
    </p>
  </div>

  {/* RIGHT — FIXED */}
  <div className="relative flex justify-center items-center min-h-[220px] md:min-h-[420px]">

    {/* Background blob */}
    <div
      className="
        absolute
        inset-0
        flex
        justify-center
        items-center
        pointer-events-none
      "
    >
      <div
        className="
          w-[780px]
          md:w-[680px]
          aspect-square
          bg-no-repeat
          bg-contain
          bg-center
        "
        style={{
          backgroundImage:
            "url('https://irarealty.in/static/media/Welcome-To-Ira-background.3618cfed43a0d9e365dd.jpg')",
        }}
      />
    </div>

    {/* Foreground image */}
    <img
      src={section4.image_url}
      className="
        relative
        z-10
        w-[280px]
        md:w-[420px]
        rounded-xl
        object-contain
       pt-10
      "
      alt="Elevate"
    />

  </div>
</section>

    </main>
  );
}