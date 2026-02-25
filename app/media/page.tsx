"use client";
import { useEffect, useState, useRef } from "react";
type MediaItem = {
  media_id: number;
  description: string;
  sub_description: string;
  backgroud_image: string; 
  redirect_url: string;
  date: string;
  language: string;
};
export default function MediaPage() {
  const [hero, setHero] = useState<any>(null);
  const [media, setMedia] = useState<MediaItem[]>([]);
const [filter, setFilter] = useState("All");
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

  const fetchAll = async () => {
    try {
      const [mediaRes, keyRes, ] = await Promise.all([
        fetch("https://irarealty.in/cms/api/getMediaDetails").then((res) =>
          res.json()
        ),
        getExtensionKey(),  
      ]);

      console.log("EXT KEY RESPONSE:", keyRes);

      setHero(mediaRes?.header?.section1);
      setMedia(mediaRes?.header?.section2?.media || []);
    } catch (err) {
      console.error("API ERROR:", err);
    }
  };

  fetchAll();
}, []);


  if (!hero) {
    return (
<p>not found</p>
     

    ) 
  }
const filteredMedia =
  filter === "All"
    ? media
    : media.filter(
        (item) =>
          item.language?.toLowerCase().trim() ===
          filter.toLowerCase()
      );


  return (
 
  <main className= "bg-gray-50 min-h-screen">

      {/* HERO */}
      <section className="relative h-[60vh] md:h-[45vh] overflow-hidden">

  {/* Background Image */}
 <img
  src={
    hero.img_url?.startsWith("http")
      ? hero.img_url
      : `https://irarealty.in${hero.img_url}`
  }
  alt="Media Background"
  className="absolute inset-0 w-full h-full object-cover"
/>



  {/* Glass Content Box */}
  <div
    className="
      absolute
      top-1/2 left-1/2
      -translate-x-1/2 -translate-y-1/2

      md:top-[120px]
      md:left-[140px]
      md:translate-x-0
      md:translate-y-0

      w-[90%]
      sm:w-[80%]
      md:w-[650px]

      bg-black/60
      backdrop-blur-lg
      text-white

      px-6 py-6
      md:px-10 md:py-8

      rounded-2xl
      
    "
  >
    <h1 className=" text-[20px] md:text-2xl font-semibold  mb-4">
      {hero.title}
    </h1>

    <p className="text-sm md:text-[15px] leading-relaxed">
      {hero.descriptison}
    </p>
  </div>

</section>

{/* MEDIA GRID */}
<section className="bg-white py-16">
  <div className="max-w-[1050px] mx-auto px-4">

    {/* HEADER + FILTER */}
    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-14 max-w-4xl mx-auto">
      
      <h2 className=" text-5xl font-serif text-[#2c2c8c] text-center md:text-left mb-6 md:mb-0">
       FEATURED MEDIA
      </h2>

      {/* FILTER DROPDOWN */}
      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="border border-gray-300 px-6 py-3 rounded-lg
        focus:outline-none focus:ring-4 focus:ring-sky-200
        hover:border-[#2c2c8c] transition-all duration-200"
      >
        <option value="All">All</option>
        <option value="English">English</option>
        <option value="Telugu">Telugu</option>
      </select>
    </div>


    {/* GRID */}
<div className="
  grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
  gap-1 sm:gap-4 lg:gap-6
">


      {filteredMedia.map((item) => {
  const CardWrapper = item.redirect_url ? "a" : "div";

  return (
    <CardWrapper
      key={item.media_id}
      href={item.redirect_url || undefined}
      target={item.redirect_url ? "_blank" : undefined}
      rel={item.redirect_url ? "noopener noreferrer" : undefined}
      className="relative group bg-white rounded-lg overflow-hidden transition-transform duration-300 hover:-translate-y-2 block"
    >
      {/* IMAGE */}
      <div className="w-full h-[250px] md:[350px] flex items-center justify-center bg-white overflow-hidden">
        <img
          src={
            item.backgroud_image?.startsWith("http")
              ? item.backgroud_image
              : `https://irarealty.in${item.backgroud_image}`
          }
          alt={item.description}
          className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
      </div>

      {/* HOVER OVERLAY */}
      <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-end p-4 text-white">
        <p className="text-sm mb-1 line-clamp-3">
          {item.description}
        </p>

        <p className="text-xs mb-2 text-gray-300">
          {item.date}
        </p>

        {item.redirect_url && (
          <span className="bg-[#2c2c8c] px-4 py-1.5 rounded-md text-sm w-fit">
            View Article
          </span>
        )}
      </div>
    </CardWrapper>
  );
})}

    </div>
  </div>
</section>
    </main>
  );
}
