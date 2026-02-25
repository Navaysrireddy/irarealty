'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import EnquireModal from '../components/EnquireModal'; 
import { useRouter } from "next/navigation";

// --- ICONS ---
import { 
  ChevronDown, 
  ArrowLeft, 
  ArrowRight as ArrowRightLucide, 
  ArrowRight 
} from 'lucide-react';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';

// ==========================================
// 1. HELPER COMPONENTS
// ==========================================

// Safely render HTML content from API
const SafeHTML = ({ html, className }: any) => {
  return (
    <div 
      className={className} 
      dangerouslySetInnerHTML={{ __html: html }} 
    />
  );
};

// ==========================================
// 2. SUB-COMPONENTS
// ==========================================

// --- COMPONENT: HERO SLIDER ---
const HeroSlider = ({ slides }: any) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!slides || slides.length === 0) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 3000);
    return () => clearInterval(timer);
  }, [slides]);

  if (!slides || slides.length === 0) return null;

  const nextSlide = () => setCurrent(current === slides.length - 1 ? 0 : current + 1);
  const prevSlide = () => setCurrent(current === 0 ? slides.length - 1 : current - 1);

  return (
    <section className="relative w-full h-screen bg-gray-900 overflow-hidden group">
      {slides.map((slide: any, index: number) => (
        <div
          key={index}
          className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
            index === current ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <div className="relative w-full h-full bg-gray-800">
            <Image
              src={slide.largeimg_url}
              alt={slide.smalldescription}
              fill
              className="object-cover"
              priority={index === 0}
              unoptimized={true} 
            />
            {/* Optional Overlay */}
            <div className="absolute inset-0 bg-black/10"></div>
          </div>
        </div>
      ))}

      <div className="absolute bottom-0 right-0 w-full lg:w-[50%] h-[40px] z-20 flex">
        <div className="bg-[#FFC20E] w-full lg:w-[20%] flex items-center justify-center gap-4 text-[#1a1a1a]">
          
          {/* PREVIOUS BUTTON */}
          <button 
            onClick={prevSlide} 
            disabled={current === 0} 
            className={`p-1 transition-opacity duration-300 ${
              current === 0 
                ? 'opacity-30 cursor-not-allowed' 
                : 'hover:opacity-70 cursor-pointer' 
            }`}
          >
            <FaArrowLeft className="w-4 h-4" />
          </button>
          
          <span className="font-bold text-sm tracking-widest">
            {current + 1} / {slides.length}
          </span>

          {/* NEXT BUTTON */}
          <button 
            onClick={nextSlide} 
            disabled={current === slides.length - 1} 
            className={`p-2 transition-opacity duration-300 ${
              current === slides.length - 1 
                ? 'opacity-30 cursor-not-allowed' 
                : 'hover:opacity-70 cursor-pointer' 
            }`}
          >
            <FaArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="hidden lg:flex bg-white flex-1 items-center px-8">
          <p className="text-[#1a1a1a] text-[15px] font-medium tracking-wide truncate">
            {slides[current].smalldescription}
          </p>
        </div>
      </div>
    </section>
  );
};


// --- COMPONENT: ABOUT SECTION ---
const AboutSection = ({ data }: any) => {
  if (!data) return null;

  return (
    <section className="bg-white py-12 lg:py-28 overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
          
          {/* Left: Text */}
          <div className="px-0 lg:pl-5 lg:pr-20 text-center lg:text-left">
            <h2 className="text-[#362a82] text-2xl md:text-3xl lg:text-[46px] font-serif leading-[1.3] lg:leading-[1.3] mb-4 lg:mb-6 uppercase tracking-wider">
              {data.title}
            </h2>
            <div className="text-gray-600 text-[14px] md:text-[15px] leading-[1.8] lg:leading-[2.2] font-stretch-semi-condensed text-center lg:text-left">
              <p>{data.description}</p>
            </div>
          </div>

          {/* Right: Image */}
          <motion.div 
            className="relative w-full h-[250px] md:h-[400px] lg:h-[500px] rounded-2xl overflow-hidden mt-4 lg:mt-0"
            initial={{ opacity: 0, scale: 1 }} 
            whileInView={{ opacity: 1, scale: 1 }} 
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: "easeOut" }} 
          >
            <Image
              src={data.image_url} 
              alt={data.title}
              fill
              className={"object-contain lg:object-fill" }
              unoptimized={true}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};



// --- COMPONENT: FEATURED PROJECTS ---
const FeaturedProjects = ({ data }: any) => {
  const router = useRouter();
  const [locIndex, setLocIndex] = useState(0);
  const [catIndex, setCatIndex] = useState(0);
  const [projIndex, setProjIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);

  if (!data || !data.section_card || data.section_card.length === 0)
    return null;

  // ================= DERIVED DATA =================
  const locations = data.section_card;
  const activeLocation = locations[locIndex];

  const categories = activeLocation?.category || [];
  const activeCategory = categories[catIndex];

  const projects = activeCategory?.projects || [];

  // ================= DEFAULT PROJECT (ONCE) =================
  useEffect(() => {
    if (!selectedProject && projects.length > 0) {
      setSelectedProject(projects[0]); 
    }
  }, [projects, selectedProject]);

  // ================= HANDLERS =================
  const handleLocationChange = (index: number) => {
    setLocIndex(index);
    setCatIndex(0);
    setProjIndex(0);
    setIsLocationOpen(false);
  };

  //  IMPORTANT — DO NOT change image here
  const handleCategoryChange = (index: number) => {
    setCatIndex(index);
    setProjIndex(0);
    setIsCategoryOpen(false);
   
  };

  //  ONLY place where image changes
  const handleProjectSelect = (index: number) => {
    setProjIndex(index);
    setSelectedProject(projects[index]);
  };

  const handlePrevProject = () => {
    if (!projects.length) return;
    const newIndex = projIndex === 0 ? projects.length - 1 : projIndex - 1;
    setProjIndex(newIndex);
    setSelectedProject(projects[newIndex]);
  };

  const handleNextProject = () => {
    if (!projects.length) return;
    const newIndex =
      projIndex === projects.length - 1 ? 0 : projIndex + 1;
    setProjIndex(newIndex);
    setSelectedProject(projects[newIndex]);
  };

  // ================= NAVIGATION =================
  const EXTERNAL_LINKS: Record<string, string> = {
    "1": "https://aspiration.irarealty.in/",
    "2": "https://miracle.irarealty.in/",
  };

  const handleNavigation = () => {
    if (!selectedProject?.project_id) return;

    const currentId = selectedProject.project_id.toString();

    const externalUrl = EXTERNAL_LINKS[currentId];
    if (externalUrl) {
      window.open(externalUrl, "_blank");
      return;
    }

    if (selectedProject.slug) {
      router.push(`/projects/${selectedProject.slug.toLowerCase()}`);
      return;
    }

    router.push(`/projects/${currentId}`);
  };

  const getCardBg = () => "bg-[#FFC20E]";

  if (!selectedProject) return null;

  return (
    <section className="bg-white py-12 lg:py-16 font-sans">
      <div className="container mx-auto px-4 md:px-6 lg:px-12">
        {/* Title */}
        <div className="mb-8 lg:mb-12">
          <h2 className="text-[#362a82] text-2xl md:text-3xl text-center lg:text-start lg:text-[40px] font-serif font-medium uppercase tracking-wide">
            {data.title}
          </h2>
        </div>
{/* ================= MOBILE / TABLET VIEW ================= */}
<div className="lg:hidden flex flex-col gap-6">

  {/* Filters Row */}
  <div className="flex flex-row gap-4 w-full z-30">

    {/* Location Dropdown */}
    <div className="relative flex-1">
      <button
        onClick={() => {
          setIsLocationOpen(!isLocationOpen);
          setIsCategoryOpen(false);
        }}
        className="w-full bg-gray-100 text-gray-800 border border-gray-200 px-4 py-3 rounded-lg flex items-center justify-between text-sm font-semibold shadow-sm"
      >
        {activeLocation.location}
        <ChevronDown
          size={16}
          className={`transition-transform duration-200 ${
            isLocationOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isLocationOpen && (
        <div className="absolute top-full left-0 w-full mt-2 bg-white rounded-lg shadow-xl border border-gray-100 z-40 overflow-hidden">
          {locations.map((loc: any, idx: number) => (
            <button
              key={loc.location_id}
              onClick={() => handleLocationChange(idx)}
              className="w-full text-left px-4 py-3 text-sm hover:bg-gray-50 border-b border-gray-50 last:border-0"
            >
              {loc.location}
            </button>
          ))}
        </div>
      )}
    </div>

    {/* Category Dropdown */}
    <div className="relative flex-1">
      <button
        onClick={() => {
          setIsCategoryOpen(!isCategoryOpen);
          setIsLocationOpen(false);
        }}
        className="w-full bg-gray-100 text-gray-800 border border-gray-200 px-4 py-3 rounded-lg flex items-center justify-between text-sm font-semibold shadow-sm"
      >
        {activeCategory?.category_name || "Select"}
        <ChevronDown
          size={16}
          className={`transition-transform duration-200 ${
            isCategoryOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isCategoryOpen && (
        <div className="absolute top-full left-0 w-full mt-2 bg-white rounded-lg shadow-xl border border-gray-100 z-40 overflow-hidden">
          {categories.map((cat: any, idx: number) => (
            <button
              key={cat.category_id}
              onClick={() => handleCategoryChange(idx)}
              className="w-full text-left px-4 py-3 text-sm hover:bg-gray-50 border-b border-gray-50 last:border-0"
            >
              {cat.category_name}
            </button>
          ))}
        </div>
      )}
    </div>
  </div>

  {/* Mobile Project Card */}
  <div className="flex flex-col rounded-xl overflow-hidden shadow-lg">
    
    {/* Image */}
    <div
      onClick={handleNavigation}
      className="relative w-full h-[260px] md:h-[340px] cursor-pointer"
    >
      <Image
        src={selectedProject.image_url}
        alt={selectedProject.title}
        fill
        className="object-cover"
        unoptimized
      />

      {/* Category Badge */}
      <div className="absolute top-0 left-0 bg-[#362a82] text-white px-5 py-2 text-sm font-medium rounded-br-lg shadow-md z-10">
        {activeCategory?.category_name}
      </div>
    </div>

    {/* Content */}
    <div className={`${getCardBg()} p-6 flex flex-col`}>
      <h3
        onClick={handleNavigation}
        className="text-xl font-bold text-[#1a1a1a] mb-2 cursor-pointer"
      >
        {selectedProject.title}
      </h3>

      <p className="text-sm font-semibold text-gray-800 mb-3">
        {selectedProject.location}
      </p>

      <div className="w-full h-px bg-black/10 my-2" />

      <p className="text-sm font-bold text-gray-900 mt-2 mb-1">
        {selectedProject.smalldescription}
      </p>

      <div className="text-[13px] text-gray-800 leading-relaxed mb-6 line-clamp-4">
        <div
          dangerouslySetInnerHTML={{
            __html: selectedProject.description,
          }}
        />
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          setIsModalOpen(true);
        }}
        className="self-center bg-[#362a82] hover:bg-[#2c1f5b] text-white px-4 py-2 rounded text-sm font-medium"
      >
        {selectedProject.enq_button_text || "Enquire Now"}
      </button>
    </div>
  </div>

  {/* Mobile Navigation */}
  <div className="flex items-center justify-between px-2">
    <button
      onClick={handlePrevProject}
      className="flex items-center gap-2 text-[#362a82] font-semibold text-sm"
    >
      <ArrowLeft size={18} /> Prev
    </button>

    <button
      onClick={handleNextProject}
      className="flex items-center gap-2 text-[#362a82] font-semibold text-sm"
    >
      Next <ArrowRightLucide size={18} />
    </button>
  </div>
</div>

        {/* ================= DESKTOP VIEW ================= */}
        <div className="hidden lg:flex flex-row gap-8">
          {/* LEFT SIDEBAR */}
          <div className="w-70 bg-[#F3815C33] p-8 flex flex-col items-center shrink-0 min-h-150 z-20 rounded-xl">
            {/* Location */}
            <div className="relative w-full max-w-38 mb-6">
              <button
                onClick={() => setIsLocationOpen(!isLocationOpen)}
                className="bg-white text-black font-semibold px-6 py-3 rounded-xl shadow-sm text-sm w-full flex items-center justify-between"
              >
                {activeLocation.location}
                <ChevronDown size={16} />
              </button>

              {isLocationOpen && (
                <div className="absolute top-full left-0 w-full bg-white mt-2 rounded-lg shadow-lg overflow-hidden z-30">
                  {locations.map((loc: any, idx: number) => (
                    <button
                      key={loc.location_id}
                      onClick={() => handleLocationChange(idx)}
                      className="w-full text-left px-6 py-3 text-sm hover:bg-gray-50"
                    >
                      {loc.location}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Categories */}
            <div className="w-full flex flex-col">
              {categories.map((cat: any, idx: number) => (
                <div
                  key={cat.category_id}
                  className={`py-6 ${
                    idx !== categories.length - 1
                      ? "border-b border-[#7943342b]"
                      : ""
                  }`}
                >
                  <button
                    onClick={() => handleCategoryChange(idx)}
                    className={`text-[32px] font-bold uppercase text-left w-full ${
                      catIndex === idx
                        ? "text-[#362a82]"
                        : "text-[#b9afab]"
                    }`}
                  >
                    {cat.category_name}
                  </button>

                  {/* CHILD PROJECTS */}
                  {catIndex === idx && (
                    <div className="mt-4 flex flex-col gap-3 pl-1">
                      {cat.projects.map((proj: any, pIdx: number) => (
                        <button
                          key={proj.project_id}
                          onClick={() => handleProjectSelect(pIdx)}
                          className={`text-left text-[24px] ${
                            selectedProject?.project_id === proj.project_id
                              ? "text-[#1a1a1a] font-bold"
                              : "text-gray-500"
                          }`}
                        >
                          {proj.title}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT STICKY PANEL */}
          <div className="flex-1 relative">
            <div className="sticky top-24 bg-gray-100 rounded-xl overflow-hidden min-h-[600px]">
              {/* Background Image */}
              <div
                onClick={handleNavigation}
                className="absolute inset-0 w-full h-full cursor-pointer"
              >
                <Image
                  src={selectedProject.image_url}
                  alt={selectedProject.title}
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  unoptimized
                />
              </div>

              {/* Overlay */}
              <div
                onClick={handleNavigation}
                className={`${getCardBg()} absolute top-0 left-0 w-[35%] p-4 z-10 rounded-br-[20px] cursor-pointer`}
              >
                <h3 className="text-[32px] font-bold text-[#1a1a1a] mb-2">
                  {selectedProject.title}
                </h3>

                <p className="text-[15px] text-gray-800 mb-4 font-medium">
                  {selectedProject.location}
                </p>

                <div className="text-[15px] text-gray-800 mb-6 line-clamp-6">
                  <div
                    dangerouslySetInnerHTML={{
                      __html: selectedProject.description,
                    }}
                  />
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsModalOpen(true);
                  }}
                  className="self-center bg-[#362a82] text-white px-4 py-2 rounded"
                >
                  {selectedProject.enq_button_text || "Enquire Now"}
                </button>
              </div>
            </div>
          </div>
        </div>

        <EnquireModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          projectName={selectedProject?.title}
        />
      </div>
    </section>
  );
};



// --- COMPONENT: WHY IRA ---
const WhyIra = ({ data }: any) => {
  if (!data || !data.section_card) return null;

  // Background colors array to cycle through
  const bgColors = ["bg-[#EFEBF9]", "bg-[#FEECE9]", "bg-[#FFF8E1]", "bg-[#F3E5F5]"];

  return (
    <section className="bg-[#FAFAFA] py-12 md:py-16 lg:py-20 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 lg:px-12">
        <h2 className="text-[#362a82] text-2xl md:text-3xl lg:text-[40px] font-serif font-medium mb-8 md:mb-12 text-center lg:text-left uppercase">
          {data.title}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 perspective-1000">
          {data.section_card.map((feature: any, index: number) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, rotateY: 90 }}
              whileInView={{ opacity: 1, rotateY: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.2, type: "spring", bounce: 0.4 }}
              className="bg-white p-6 md:p-8 rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_4px_25px_rgba(0,0,0,0.08)] transition-shadow duration-300 border border-gray-100 flex flex-col h-full items-start "
            >
              {/* Icon Circle */}
              <div className={`w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center  mb-6 md:mb-8 ${bgColors[index % bgColors.length]} overflow-hidden relative shrink-0`}>
                <div className="w-16 h-16 md:w-20 md:h-35 relative">
                    <Image 
                        src={feature.icon_url} 
                        alt={feature.title} 
                        fill
                        className="object-contain"
                        unoptimized={true}
                    />
                </div>
              </div>

              {/* Title Area */}
              <div className="w-full mb-3 md:mb-6 items-center">
                <h3 className="text-[#1a1a1a] text-xl md:text-2xl lg:text-[28px] font-bold leading-tight text-center lg:text-start tracking-wide hyphens-auto">
                  {feature.title}
                </h3>
              </div>

              {/* Description */}
              <div className="text-gray-500 text-sm md:text-[15px] lg:leading-[1.8] font-stretch-semi-condensed text-center lg:text-start w-full">
                <SafeHTML html={feature.description} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};


// --- COMPONENT: REVOLUTION ---
const Revolution = ({ data }: any) => {
  if (!data) return null;

  return (
    <section className="bg-white py-12 lg:py-10 overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12 ">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left: Text */}
          <div className="relative w-full flex flex-col items-center text-center lg:items-start lg:text-left justify-center">
            <h2 className="text-[#362a82] text-3xl lg:text-[40px] tracking-wide mb-6 uppercase">
              {data.title}
            </h2>

            <p className="text-[#1a1a1a] text-[18px] font-bold italic mb-6 font-serif">
              "{data.sub_title}"
            </p>

            <div className="text-gray-600 text-[15px] leading-[1.8] mb-10 font-semibold justify-center max-w-lg">
               <SafeHTML html={data.description} />
            </div>

            <Link 
              href={data.redirect_url || '#'} 
              className="inline-flex items-center gap-2 text-[#362a82] font-medium group transition-all"
            >
              <span className="border-b border-transparent group-hover:border-[#362a82] transition-colors">
                Read More
              </span>
              <ArrowRight 
                size={18} 
                className="transform group-hover:translate-x-1 transition-transform duration-300" 
              />
            </Link>
          </div>

          {/* Right: Image */}
          <div className="relative w-full h-[300px] md:h-[400px] flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[500px] h-full">
              <Image
                src={data.image_url} 
                alt={data.title}
                fill
                className="object-contain" 
                unoptimized={true}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


// ==========================================
// 4. MAIN PAGE COMPONENT
// ==========================================

export default function Home() {
  const [data, setData] = useState<any>(null);
  // const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('https://irarealty.in/cms/api/home/getHomeSections');
        const json = await response.json();
        setData(json);
      } catch (error) {
        console.error('Error fetching home sections:', error);
      } 
    };

    fetchData();
  }, []);

  // if (loading) {
  //   return (
  //     <div className="flex items-center justify-center min-h-screen bg-white">
  //       <div className="text-[#362a82] text-xl font-bold animate-pulse">Loading IRA Realty...</div>
  //     </div>
  //   );
  // }

  if (!data || !data.homesections) {
    return null; // Or return a loading skeleton/error div
  }

  const { homesections } = data;

  return (
    <main className="min-h-screen">
      <HeroSlider slides={homesections.section1} />
      <AboutSection data={homesections.section2} />
      <FeaturedProjects data={homesections.section3} />
      <WhyIra data={homesections.section4} />
      <Revolution data={homesections.section5} />
    </main>
  );
}