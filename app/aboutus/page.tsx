'use client';

import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function AboutUsPage() {
  // FIXED: Added <any> so TypeScript allows the API data to be stored here
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
const [isFlipped, setIsFlipped] = useState(false);



const [flippedIndex, setFlippedIndex] = useState<number | null>(null);

const toggleCard = (index: number) => {
  setFlippedIndex((prev) => (prev === index ? null : index));
};
  // --- Fetch Data ---
  useEffect(() => {
    fetch("https://irarealty.in/cms/api/AboutUs/getAboutUsSections")
      .then((res) => res.json())
      .then((res) => {
        if (res.status === "success" && res.aboutussections) {
          setData(res.aboutussections);
        }
      })
      .catch((err) => console.error("Error fetching About Us data:", err))
      .finally(() => setLoading(false));
  }, []);


  if (!data) return null;

  const { section1, section2, section3, section4, section5, section6 } = data;

  return (
    <div className="w-full bg-white overflow-x-hidden">
      
      {/* =========================================
           1. HERO SECTION
          ========================================= */}
      <div className="relative h-[48vh] md:h-[35vh] lg:h-[48vh] w-full bg-slate-50 overflow-hidden">
        
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={section1.img_url}
            alt={section1.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 container mx-auto px-4 sm:px-6 h-full flex items-center">
            
            {/* Text Box */}
            <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="
                bg-black/60 backdrop-blur
                p-4 sm:p-6 md:p-8
                mx-auto sm:ml-4 md:ml-5
                max-w-[90%] sm:max-w-md md:max-w-xl
                rounded-xl shadow-2xl
            "
            >
            <h1 className="text-[13px] sm:text-xl md:text-base font-bold text-white mb-2 uppercase tracking-wide">
                {section1.title}
            </h1>

            <p className="text-xs sm:text-sm md:text-base text-white leading-normal uppercase tracking-wide">
                {section1.descriptison}
            </p>
            </motion.div>
        </div>
      </div>

      {/* =========================================
           2. WELCOME TO IRA SECTION
          ========================================= */}
      <section className="container mx-auto px-6 py-12 md:py-20 mt-6 md:mt-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center ">
          
          {/* LEFT: Image Area */}
          <div className="relative flex justify-center items-center py-6 ">
            
            {/* Background Blob - Proper API Fetch with Fallback */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[110%] md:h-[130%] lg:h-[140%] max-w-[550px] z-0">
               <img
                 // Logic: Use API data if exists, otherwise use the specific URL
                 src={section2.background_image || "https://irarealty.in/static/media/Welcome-To-Ira-background.3618cfed43a0d9e365dd.jpg"}
                 alt="Background Shape"
                 className="w-full h-full object-contain opacity-90"
                 onError={(e) => {
                   e.currentTarget.style.display = 'none';
                   // These fallbacks require type assertion in strict TS, 
                   // but with our setup it should work. If red lines appear here, cast as any:
                   const parent = e.currentTarget.parentElement as HTMLElement;
                   if (parent) {
                       parent.style.background = '#e0e7ff';
                       parent.style.borderRadius = '50%';
                       parent.style.filter = 'blur(40px)';
                   }
                 }}
               />
            </div>

            {/* Foreground Image */}
            <div className="relative z-10 w-full max-w-md h-[250px] md:h-[300px] rounded-2xl overflow-hidden shadow-xl">
              <img
                src={section2.image_url} 
                alt={section2.title}
                className="w-full h-full object-cover"
              />
            </div>

          </div>

          {/* RIGHT: Text Content */}
          <div className="flex flex-col space-y-5 lg:pl-4 pr-0 md:pr-6 md:mt-5 lg:mt-0 ">
            <h2 className="text-3xl md:text-4xl lg:text-[40px] font-bold text-[#362a82] uppercase tracking-wider text-center lg:text-left ">
              {section2.title}
            </h2>
            
            <div 
                className="text-gray-600 leading-[2.0] text-center lg:text-justify  text-[15px] md:text-[16px] font-normal"
                dangerouslySetInnerHTML={{ __html: section2.description }}
            />
          </div>

        </div>
      </section>

      {/* =========================================
           3. JOIN THE REVOLUTION SECTION
          ========================================= */}
      <section className="container mx-auto px-6 py-12 md:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          
          {/* LEFT: Text Content */}
          <div className="flex flex-col space-y-6 order-2 lg:order-1">
             <h2 className="text-3xl md:text-4xl lg:text-[2.6rem] font-bold text-[#362a82] uppercase tracking-wider text-center lg:text-left">
               {section3.title}
             </h2>
             
             <div className="text-gray-600 leading-loose text-justify text-[15px] md:text-[16px] space-y-4 font-normal pr-0 lg:pr-6">
                 
               {/* --- MOBILE & TABLET VIEW ONLY (< 1024px) --- */}
               <p className="block lg:hidden text-center">
                   We believe what we did yesterday is not enough for tomorrow. As a customer, your real investment should not be restricted to just the apartment, plot or property. With IRA Realty, you get a share in the company too.
               </p>
               
               {/* --- DESKTOP VIEW ONLY (>= 1024px) --- */}
               <div className="hidden lg:block">
                   <div dangerouslySetInnerHTML={{ __html: section3.description }} />
               </div>

             </div>

             <div className="flex flex-col space-y-3 mt-2 items-center lg:items-start">
                <p className="text-[#1A1A1A] font-bold italic text-lg text-center lg:text-left">
                   {section3.tag_line}
                </p>
                
                {section3.redirect_url && (
                    <Link href={"/join-the-revolution"} className="inline-flex items-center text-[#362a82] hover:text-blue-800 font-semibold transition-colors">
                    Read More <span className="ml-2">→</span>
                    </Link>
                )}
             </div>
          </div>

          {/* RIGHT: Image Area */}
          <div className="relative flex justify-center items-center order-1 lg:order-2">
             <div className="relative w-full max-w-lg h-[300px] md:h-[400px]">
                <img 
                   src={section3.image_url} 
                   alt="Join the Revolution"
                   className="w-full h-full object-contain"
                />
             </div>
          </div>

        </div>
      </section>

      {/* =========================================
           4. VISION & MISSION SECTION
          ========================================= */}
      <section className="w-full bg-[#FFF9F5] pb-12 md:pb-16 pt-12 md:pt-0 mt-12 md:mt-14">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            
            {/* LEFT: Image Area (Popping Up) */}
            <div className="relative flex justify-center lg:justify-start order-1">
               <div className="relative w-full max-w-[550px] h-[350px] md:h-[600px] shadow-2xl -mt-20 md:-mt-10 z-10 rounded-sm overflow-hidden bg-gray-200">
                  <img 
                      src={section4.image_url} 
                      alt={section4.title}
                      className="w-full h-full object-cover"
                   />
               </div>
            </div>

            {/* RIGHT: Text Content */}
            <div className="flex flex-col space-y-6 order-2 md:pt-10 lg:ml-[-1rem]">
               
               <h2 className="text-3xl md:text-4xl lg:text-[40px] font-bold text-[#362a82] uppercase tracking-wider text-center lg:text-left">
                  {section4.title}
               </h2>
               
               {/* Vision & Mission Content */}
               <div 
                   className="text-gray-600 leading-relaxed text-[15px] md:text-[16px] font-normal space-y-4 [&>p]:mb-4 [&>p>b]:text-black items-center text-center lg:text-justify"
                   dangerouslySetInnerHTML={{ __html: section4.description }}
               />

               {/* Quote */}
               <div className="pt-2">
                 <p className="text-[#1A1A1A] font-bold italic text-lg md:text-xl leading-relaxed text-center lg:text-left">
                   {section4.tag_line}
                 </p>
               </div>

            </div>

          </div>
        </div>
      </section>

      {/* =========================================
           5. WHAT SETS IRA APART SECTION
          ========================================= */}
      <section className="w-full bg-white py-16 md:py-24">
        <div className="container mx-auto px-6 text-center">
          
          {/* Header Section */}
          <div className="max-w-4xl mx-auto mb-12 space-y-3">
              <h2 className="text-3xl md:text-4xl lg:text-[40px] font-bold text-[#362a82] uppercase tracking-wider">
                {section5.title}
              </h2>
              <div 
                className="text-gray-600 leading-relaxed text-[15px] md:text-[16px] font-normal"
                dangerouslySetInnerHTML={{ __html: section5.description }}
              />
          </div>

          {/* Grid Section */}
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-8">
              
             {/* Added explicit 'any' type to map parameters to avoid strict implicit any error */}
             {section5.section_card?.map((card: any, index: number) => (
                 <div key={index} className="flex flex-col items-center space-y-6">
                    <div className="w-28 h-28 bg-white rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.08)] flex items-center justify-center">
                        <div className="w-24 h-24 rounded-full flex items-center justify-center overflow-hidden p-2">
                           <img src={card.icon_url} alt="icon" className="w-full h-full object-contain" />
                        </div>
                    </div>
                    <div 
                        className="text-gray-700 max-w-xs text-[15px] [&>b]:text-black"
                        dangerouslySetInnerHTML={{ __html: card.description }}
                    />
                 </div>
             ))}

          </div>

        </div>
      </section>

      {/* =========================================
           6. THE TEAM SECTION
          ========================================= */}
      <section className="w-full bg-white pb-20 pt-10">
        <div className="container mx-auto px-6">
          
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-[40px] font-bold text-[#362a82] uppercase tracking-wider">
              {section6.title}
            </h2>
          </div>

          {/* Flex Container for Centering Last Row */}
          <div className="flex flex-wrap justify-center gap-8 lg:gap-10">
            {/* Added explicit 'any' type to map parameters */}
            {section6.section_card?.map((member: any, index: number) => (
              // CARD WRAPPER:
              <div key={index} className="w-full md:w-[45%] lg:w-[30%] max-w-[400px] flex flex-col items-center">
                
                {/* Flip Card */}
              {/* Flip Card */}
<div
  onClick={() => toggleCard(index)}
  className="group w-full h-[420px] [perspective:1000px] cursor-pointer"
>
  <div
    className={`
      relative w-full h-full rounded-2xl shadow-xl
      transition-all duration-700
      [transform-style:preserve-3d]

      /* ✅ desktop hover */
      lg:group-hover:[transform:rotateY(180deg)]

      /* ✅ mobile click */
      ${flippedIndex === index ? "[transform:rotateY(180deg)]" : ""}
    `}
  >
    {/* Front Face */}
    <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] rounded-2xl overflow-hidden bg-gray-100">
      <img
        src={member.image_url}
        alt={member.name}
        className="w-full h-full object-cover object-bottom"
      />
    </div>

    {/* Back Face */}
    <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] bg-[#362a82] text-white rounded-2xl p-7 flex flex-col justify-center items-center text-left">
      <div className="overflow-y-auto max-h-full [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
        <p className="text-[15px] leading-loose font-light">
          {member.smalldescription}
        </p>
      </div>
    </div>
  </div>
</div>


                {/* Name & Role */}
                <div className="text-center mt-6 space-y-1">
                   <h3 className="text-lg font-bold text-[#362a82] uppercase tracking-wide">
                     {member.name}
                   </h3>
                   <p className="text-gray-500 font-medium text-sm">
                     {member.designation}
                   </p>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
};