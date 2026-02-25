'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import EnquireModal from '../EnquireModal'; 

const JoinTheRevolution = () => {
  // FIXED: Changed type to <any> so TypeScript accepts the API data without interfaces
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // --- Fetch Data ---
  useEffect(() => {
    fetch("https://irarealty.in/cms/api/getJoinTheRevolution")
      .then((res) => res.json())
      .then((res) => {
        if (res.status === "success" && res.jointherevolution) {
          setData(res.jointherevolution);
        }
      })
      .catch((err) => console.error("Error fetching Join Revolution data:", err))
      .finally(() => setLoading(false));
  }, []);

  // if (loading) {
  //   return (
  //     <div className="w-full h-screen flex items-center justify-center bg-white">
  //       <p className="text-[#362a82] text-xl font-bold animate-pulse">
  //         Loading IRA Experience...
  //       </p>
  //     </div>
  //   );
  // }

  if (!data) return null;

  const { section1, section2, section3, section4 } = data;

  return (
    <div className="w-full bg-white overflow-x-hidden">
        
        {/* =========================================
           1. HERO SECTION
           ========================================= */}
        <div className="relative h-[48vh] md:h-[35vh] lg:h-[48vh] w-full bg-smokewhite overflow-hidden">
            <div className="absolute inset-0">
                <img
                    src={section1.image_url || "https://irarealty.in/cms/assets/uploads/fc92d6536a37c3ef73db1f632d47d4a8.jpg"}
                    alt={section1.title || "Join The Revolution Banner"}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 " />
            </div>

            <div className="relative z-10 container mx-auto px-4 sm:px-6 h-full flex items-center">
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="
                        bg-black/60 backdrop-blur-[4px]
                        p-4 sm:p-6 md:p-8
                        mx-auto sm:ml-4 md:ml-5
                        max-w-[90%] sm:max-w-md md:max-w-xl
                        rounded-xl shadow-2xl
                    "
                >
                    <h1 className="text-[13px] sm:text-xl md:text-lg font-bold text-white mb-2 uppercase tracking-wide">
                        {section1.title || "Grow With IRA"}
                    </h1>
                    
                    <p className="text-xs sm:text-sm md:text-base text-white leading-[1.6] uppercase tracking-[0.02em]">
                        {section1.description || "A REVOLUTIONARY IDEA TO GROW YOUR INVESTMENT WITH IRA"}
                    </p>
                </motion.div>
            </div>
        </div>

        {/* =========================================
           2. MAIN CONTENT SECTION (Text + Image)
           ========================================= */}
        <section className="container mx-auto px-6 md:px-10 py-12 md:py-28 lg:px-20 ">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                
                {/* LEFT: Text Content */}
                <div className="flex flex-col space-y-6 order-2 lg:order-1">
                    <h2 className="text-3xl md:text-4xl lg:text-[2.5rem] font-bold text-[#362a82] uppercase tracking-wider text-center lg:text-start">
                        {section2.title}
                    </h2>
                    
                    <div className="text-gray-600 leading-loose text-justify text-[15px] md:text-[16px] space-y-4 font-normal pr-0 md:pr-6 md:pb-0">
                        
                        {/* --- MOBILE & TABLET VIEW ONLY (< 1024px) --- */}
                        <p className="block lg:hidden text-center">
                           We believe what we did yesterday is not enough for tomorrow. As a customer, your real investment should not be restricted to just the apartment, plot or property. With IRA Realty, you get a share in the company too.
                        </p>

                        {/* --- DESKTOP VIEW ONLY (>= 1024px) --- */}
                        <div className="hidden lg:block">
                            <div dangerouslySetInnerHTML={{ __html: section2.description }} />
                        </div>

                    </div>
                </div>
    
                {/* RIGHT: Image Area */}
                <div className="relative flex justify-center items-center order-1 lg:order-2">
                    <div className="relative w-full max-w-lg h-[300px] md:h-[400px]">
                        <img 
                            src={section2.image_url || "/images/revolution-graphic.gif"} 
                            alt={section2.title}
                            className="w-full h-full object-contain"
                        />
                    </div>
                </div>
    
            </div>
        </section>

        {/* =========================================
           3. FEATURES GRID SECTION (Icons)
           ========================================= */}
        <section className="bg-white py-8 md:py-12 mb-8">
            <div className="container mx-auto px-6">
                
                <div className="text-center mb-14">
                    <h2 className="text-2xl md:text-[32px] lg:text-[40px] font-bold text-[#362a82] uppercase tracking-wider">
                        {section3.title}
                    </h2>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap text-center">
                    
                    {/* Added 'any' type to map arguments to avoid strict TS errors */}
                    {section3.section_card?.map((card: any, index: number) => (
                        <div key={index} className="flex flex-col items-center space-y-6 group">
                            <div className="w-28 h-28 bg-white rounded-lg shadow-xl flex items-center justify-center transition-transform duration-300 ">
                                <div className="w-28 h-28 rounded-full flex items-center justify-center p-4">
                                    {card.icon_url ? (
                                        <img 
                                            src={card.icon_url} 
                                            alt={card.title || "icon"} 
                                            className="w-full h-full object-contain"
                                        />
                                    ) : (
                                        <div className="w-full h-full bg-gray-100 rounded-full" />
                                    )}
                                </div>
                            </div>
                            <div 
                                className="text-gray-700 text-[15px] leading-relaxed max-w-62.5 [&>b]:text-black [&>span]:font-bold [&>span]:text-black"
                                dangerouslySetInnerHTML={{ __html: card.description }}
                            />
                        </div>
                    ))}

                </div>
            </div>
        </section>

        {/* =========================================
           4. PINK CTA SECTION
           ========================================= */}
        <section className="w-full bg-[#FFF5F2] py-6 md:py-6 text-center">
            <div className="container mx-auto px-6 max-w-5xl flex flex-col items-center">
                
                <div 
                    className="text-gray-700 text-[15px] md:text-[16px] leading-[1.8] md:leading-[2] mb-8"
                    dangerouslySetInnerHTML={{ __html: section4.description }}
                />

                <p className="text-black text-lg md:text-xl font-bold italic mb-8">
                    “{section4.tag_line}”
                </p>

                <button
                    suppressHydrationWarning={true}
                    onClick={() => setIsModalOpen(true)}
                    className="bg-[#362a82] hover:bg-[#2c1f5b] text-white font-medium py-3 px-8 rounded-[4px] shadow-lg transition-all transform hover:scale-105 cursor-pointer"
                >
                    Join IRA Today
                </button>
            </div>
        </section>

        <EnquireModal 
            isOpen={isModalOpen} 
            onClose={() => setIsModalOpen(false)} 
        />

    </div>
  );
}

export default JoinTheRevolution;