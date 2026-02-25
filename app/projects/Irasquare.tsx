"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

const slides = [
  "/images/villas/square/slide1.webp",
  "/images/villas/square/slide2.webp",
];

export default function HeroSquare() {
  const [current, setCurrent] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  /* auto slide */
  useEffect(() => {
    const id = setInterval(() => {
      setCurrent((p) => (p + 1) % slides.length);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  /* navbar color change */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative h-screen overflow-hidden">
        {slides.map((img, i) => (
          <img
            key={i}
            src={img}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
              i === current ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        <div className="absolute inset-0 bg-black/40" />

        {/* NAVBAR */}
        <header
          className={`fixed top-0 left-0 w-full z-30 transition-all duration-300 ${
            scrolled ? "bg-white text-black shadow" : "bg-transparent text-white"
          }`}
        >
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center text-sm">
            <nav className="flex gap-8">
              <a href="#home">Home</a>
              <a href="#plans">Floor Plans</a>
              <a href="#amenities">Amenities</a>
              <a href="#contact">Contact us</a>
            </nav>

            <img src="/images/villas/square/nav.png" className="h-9" />

            <div className="flex items-center gap-6">
              <div className="text-xs text-right">
                <p>Email: info@irarealty.in</p>
                <p>Call: +91 9121 777 777</p>
              </div>
              <button className="border border-lime-500 text-lime-500 px-4 py-2 rounded-full">
                Contact now
              </button>
            </div>
          </div>
        </header>

        {/* HERO CONTENT */}
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-6 text-white pt-32">
            <h1 className="text-5xl font-light leading-snug tracking-wide">
              DISCOVER LUXURY 4 BHK VILLAS IN
            </h1>

            <h2 className="text-5xl font-extralight mt-3 tracking-wide">
              ADIBATLA’S BEST GATED COMMUNITY
            </h2>

            <p className="text-lg text-gray-200 mt-6 max-w-xl">
              Own a luxurious 4 BHK villa at The Square, Adibatla.
            </p>

            <Link
              href="#schedule-visit"
              className="inline-flex items-center gap-3 bg-lime-500 text-black px-8 py-4 rounded-full mt-10"
            >
              Schedule a Site Visit →
            </Link>
          </div>
        </div>
      </section>

      {/* ================= WELCOME SECTION ================= */}
      <section className="relative bg-white py-24 overflow-hidden">

  {/* LEFT & RIGHT GREEN BARS */}
  <div className="absolute left-0 top-0 h-full w-[6px] bg-[#B7C91A]" />
  <div className="absolute right-0 top-0 h-full w-[6px] bg-[#B7C91A]" />

  <div
    className="relative max-w-7xl mx-auto px-12
               grid grid-cols-[1fr_1px_1fr] items-start gap-20"
  >

    {/* LEFT TEXT */}
    <div className="pl-16 pt-6">
      <h2 className="text-[42px] tracking-[0.22em] text-[#7A9B2D] font-light mb-8 leading-tight">
        WELCOME TO THE <br /> SQUARE
      </h2>

      <p className="text-gray-600 leading-7 max-w-md">
        Welcome to a luxury living experience at The Square,
        where every villa is designed for comfort, luxury,
        and exclusivity in the prime location of Adibatla.
      </p>

      {/* DESIGN BLOCKS */}
      <div className="absolute left-2 bottom-2">
        <img
          src="/images/villas/square/abt1.png"
          alt="design blocks"
          className="w-32 opacity-90"
        />
      </div>
    </div>

    {/* MIDDLE VERTICAL LINE */}
    <div className="relative h-full">
      <div className="absolute top-10 bottom-0 w-[1px] bg-[#B7C91A] opacity-60" />
    </div>

    {/* RIGHT IMAGE */}
    <div className="flex justify-start pt-2">
      <img
        src="/images/villas/square/about1.webp"
        alt="Welcome Square"
        className="w-[355px] shadow-xl"
      />
    </div>

  </div>
</section>




{/* ==========================project highlights================ */}
<section className="relative w-full h-[85vh] overflow-hidden">

  {/* BACKGROUND IMAGE */}
  <img
    src="/images/villas/square/image.webp"
    alt="Project Highlights"
    className="absolute inset-0 w-full h-full object-cover"
  />

  {/* LEFT BLACK GRADIENT SHADOW */}
  <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />

  {/* CONTENT */}
  <div className="relative z-10 w-full h-full px-16 py-14">

    {/* TITLE – TOP LEFT */}
    <h2
      className="text-white text-[42px] tracking-[0.25em] font-light"
      style={{ letterSpacing: "0.25em" }}
    >
      PROJECT HIGHLIGHTS
    </h2>

    {/* RIGHT BOTTOM TEXT */}
    <div className="absolute right-30 bottom-2 text-white max-w-[420px]">
      <ul className="space-y-3 text-sm leading-relaxed">
        <li>HMDA & RERA Approved Luxury Villa Project</li>
        <li>13.5 Acres of Land</li>
        <li>Majestic Entrance Gate</li>
        <li>131 East & West Facing Duplex Villas</li>
        <li>Plot Sizes: 267, 300, 330 Sq.Yd</li>
        <li>Built-Up Area: 3700 Sft for All Villas</li>
        <li>Provision for Home Automation</li>
        <li>Two Car Parking Spaces for Each Villa</li>
        <li>40’ & 30’ Wide Internal BT Roads</li>
        <li>100% Vastu</li>
        <li>Avenue Plantation, Street Lighting, Jogging Track</li>
        <li>24-hr Water Supply, Parks & Play Areas</li>
        <li>24x7 Power Back-up</li>
      </ul>
    </div>

  </div>
</section>


{/* ==========================map===================== */}



<section
  className="
    relative w-full py-24 overflow-hidden
    bg-[url('/images/villas/square/locbg.png')]
    bg-cover bg-center bg-no-repeat
  "

>
  {/* SOFT WHITE OVERLAY (for readability) */}
  <div className="absolute inset-0 bg-white/70" />

  {/* TOP LEFT CORNER LINE DESIGN */}
  <div className="absolute top-14 left-14 w-20 h-20 border-l-2 border-t-2 border-gray-500 z-10" />

  {/* CONTENT */}
  <div className="relative z-10 max-w-7xl mx-auto px-10">

    {/* MAP CARD */}
    <div className="bg-white rounded-lg shadow-xl p-6">
      <img
        src="/images/villas/square/map.png"
        alt="Prime Location Map"
        className="w-full h-auto object-contain"
      />
    </div>

    <div className="relative z-10 flex flex-col items-center text-center pt-72 px-6"></div>
  </div>
  
</section>

{/* =====================prime location section===================== */}

<section
  className="
    relative
    py-16
    -mt-80
    bg-cover
    bg-center
    overflow-hidden
  "
  style={{
    backgroundImage: "url('/images/villas/square/locbg2.png')",
  }}
>
  {/* LIGHT OVERLAY */}
  <div className="absolute inset-0 bg-white/85" />

  <div className="relative max-w-7xl mx-auto px-6">

    {/* TITLE */}
    <h2
      className="
        text-center
        text-[34px]
        tracking-[0.35em]
        text-[#7A9B2D]
        font-light
        mb-4
      "
    >
      PRIME LOCATION
    </h2>

    {/* SUB TEXT */}
    <p className="text-center max-w-3xl mx-auto text-gray-600 leading-7 mb-12">
      Imagine living in a global address at Hyderabad’s South, as a bold new
      frontier is expanding fast with enviable infrastructure. Adibatla is
      becoming an eminently desirable place to settle down.
    </p>

    {/* CARDS */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

      {/* EDUCATION */}
      <div className="bg-white shadow-xl px-8 py-10 text-center">
        <div className="flex justify-center mb-6">
          <img
            src="/images/villas/square/education.webp"
            alt="Education"
            className="w-16"
          />
        </div>

        <h3 className="text-sm tracking-widest text-[#9A6A3A] mb-6">
          EDUCATIONAL<br />INSTITUTIONS
        </h3>

        <ul className="text-sm text-gray-700 space-y-2">
          <li className="flex justify-between">
            <span>Sri Gayatri Jr College</span>
            <span className="text-[#7A9B2D]">04 Mins</span>
          </li>
          <li className="flex justify-between">
            <span>Narayana Jr College</span>
            <span className="text-[#7A9B2D]">08 Mins</span>
          </li>
          <li className="flex justify-between">
            <span>Sloka Intl School</span>
            <span className="text-[#7A9B2D]">11 Mins</span>
          </li>
          <li className="flex justify-between">
            <span>TISS University</span>
            <span className="text-[#7A9B2D]">15 Mins</span>
          </li>
          <li>
          Delhi Public School, Nadergul
17 Mins
Aga Khan Academy
20 Mins
20 Engg. Colleges nearby
20 Mins
Manchester Global School
25 Mins
GMR School of Business
27 Mins
GMR Chinmaya Vidyalaya
30 Mins
</li>
        </ul>
      </div>

      {/* WORK PLACES */}
      <div className="bg-white shadow-xl px-8 py-10 text-center">
        <div className="flex justify-center mb-6">
          <img
            src="/images/villas/square/workplace.webp"
            alt="Work Places"
            className="w-16"
          />
        </div>

        <h3 className="text-sm tracking-widest text-[#9A6A3A] mb-6">
          WORK PLACES
        </h3>

        <ul className="text-sm text-gray-700 space-y-2">
          <li className="flex justify-between">
            <span>Adibatla Aerospace SEZ</span>
            <span className="text-[#7A9B2D]">08 Mins</span>
          </li>
          <li className="flex justify-between">
            <span>TCS Campus, Adibatla</span>
            <span className="text-[#7A9B2D]">10 Mins</span>
          </li>
          <li className="flex justify-between">
            <span>Tata Aerospace</span>
            <span className="text-[#7A9B2D]">10 Mins</span>
          </li>
          <li className="flex justify-between">
            <span>Fab City</span>
            <span className="text-[#7A9B2D]">15 Mins</span>
          </li>
        </ul>
      </div>

      {/* CONNECTIVITY */}
      <div className="bg-white shadow-xl px-8 py-10 text-center">
        <div className="flex justify-center mb-6">
          <img
            src="/images/villas/square/connectivity.webp"
            alt="Connectivity"
            className="w-16"
          />
        </div>

        <h3 className="text-sm tracking-widest text-[#9A6A3A] mb-6">
          CONNECTIVITY
        </h3>

        <ul className="text-sm text-gray-700 space-y-2">
          <li className="flex justify-between">
            <span>Bengaluru ORR Exit 12</span>
            <span className="text-[#7A9B2D]">10 Mins</span>
          </li>
          <li className="flex justify-between">
            <span>ORR Exit 14</span>
            <span className="text-[#7A9B2D]">11 Mins</span>
          </li>
          <li className="flex justify-between">
            <span>Ibrahimpatnam</span>
            <span className="text-[#7A9B2D]">18 Mins</span>
          </li>
          <li className="flex justify-between">
            <span>Srisailam Highway</span>
            <span className="text-[#7A9B2D]">19 Mins</span>
          </li>
        </ul>
      </div>

    </div>
  </div>
</section>




    </>
  );
}
