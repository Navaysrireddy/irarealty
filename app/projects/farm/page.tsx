"use client";
import Image from "next/image";
import { useState } from "react";

const Farm = () => {
  const [city, setCity] = useState("Kalaburagi (Gulbarga)");

  return (
    <section className="w-full">

      {/* ================= HERO SECTION ================= */}
      <div className="relative w-full h-[520px] md:h-[690px]">
        <Image
          src="/assets/irafarm_life_main.png"
          alt="Ira Farm Life Project"
          fill
          priority
          className="object-cover"
        />

        {/* Overlay Glass Card */}
        <div className="
          absolute
          top-[90px]
          md:top-[140px]
          left-4
          md:left-6
          max-w-[90%]
          md:max-w-md
          rounded-xl
          bg-black/50
          backdrop-blur-md
          p-6
          md:p-8
          text-white
        ">
          <h3 className="font-serif text-[22px] md:text-[28px] leading-[32px] md:leading-[38px] tracking-[0.03em] uppercase">
            FARM LAND
          </h3>

          <p className="text-xs md:text-sm text-gray-200 mt-2">
            IRAFarm Life is an opportunity to invest in fertile
            agricultural land. The land is managed with the help
            of farm hands arranged by us.
          </p>
        </div>
      </div>

      {/* ================= PIPELINE BAR ================= */}
      <div className="relative flex justify-center -mt-8 md:-mt-10 z-10 px-4">
        <div className="
          w-full
          md:w-[90%]
          max-w-5xl
          bg-white
          rounded-2xl
          shadow-xl
          px-6
          py-4
        ">
          <div className="flex items-center gap-3 justify-center md:justify-start md:ml-[230px]">
            <Image
              src="/assets/category-icon1.jpg"
              alt="Location"
              width={40}
              height={24}
            />
            <p className="text-base md:text-lg font-medium text-gray-800">
              Pan India
            </p>
          </div>
        </div>
      </div>

      {/* ================= PROJECTS SECTION ================= */}
      <div className="max-w-6xl mx-auto px-4 md:px-6 pt-16 pb-20 w-full">

        {/* HEADER + DROPDOWN */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-12">
          <h2 className="font-serif text-[26px] md:text-[36px] leading-[34px] md:leading-[46px] text-[#2c2c8c] uppercase">
            Projects in {city}
          </h2>

          <select
            className="border border-gray-400 px-4 py-2 rounded-md text-sm w-full md:w-auto"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          >
            <option>Hyderabad</option>
            <option>Bangalore</option>
            <option>Kalaburagi (Gulbarga)</option>
          </select>
        </div>

        {/* ✅ SHOW CARD ONLY FOR KALABURAGI */}
        {city === "Kalaburagi (Gulbarga)" && (
          <div className="w-full md:max-w-[510px] bg-white rounded-xl shadow-lg overflow-hidden">

            {/* Card Image */}
            <div className="relative">
              <Image
                src="/assets/5133be29b845cca404dea2e7c4f65d70.jpg"
                alt="Farm Life"
                width={500}
                height={320}
                className="w-full object-cover"
              />

              <span className="absolute top-4 right-4 bg-[#2c2c8c] text-white px-4 py-1 rounded-full text-xs md:text-sm">
                Ongoing
              </span>
            </div>

            {/* Card Content */}
            <div className="p-5 md:p-6">

              <h3 className="text-[20px] md:text-[22px] font-semibold text-gray-900 mb-4">
                Farm Life
              </h3>

              {/* Row 1 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6 text-[14px] mb-4">
                <div className="flex items-center gap-2">
                  <Image src="/assets/location-icon.jpg" alt="" width={12} height={12} />
                  Kalaburagi (Gulbarga)
                </div>

                <div className="flex items-center md:justify-end gap-2">
                  <Image src="/assets/dimensions-icon.jpg" alt="" width={17} height={20} />
                  IRA Farm Life
                </div>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6 text-[13px]">
                <span>
                  Unit Size :
                  <span className="ml-1 font-medium text-gray-900 text-[14px]">
                    Minimum 10 acres
                  </span>
                </span>

                <span className="md:text-right">
                  Luxury Level :
                  <span className="ml-1 font-medium text-gray-900 text-[14px]">
                    Premium
                  </span>
                </span>
              </div>

              {/* Buttons */}
              <div className="flex flex-col md:flex-row gap-4 md:gap-10">
                <a
                  href="/projects/farmlife"
                  className="bg-[#2c2c8c] text-white px-6 py-3 rounded-lg text-sm font-medium w-full md:min-w-[200px] text-center"
                >
                  View Project Details
                </a>

                <a
                  href="/uploads/3dd3f6a4d3df3b431f1a4505b012a331.pdf"
                  target="_blank"
                  className="border border-[#2c2c8c] text-[#2c2c8c] px-6 py-3 rounded-lg text-sm font-medium w-full md:min-w-[220px] flex items-center justify-center gap-3"
                >
                  Download Brochure
                  <Image src="/assets/download-icon.jpg" alt="" width={18} height={18} />
                </a>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default Farm;
