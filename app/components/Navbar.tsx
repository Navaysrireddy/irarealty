'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation'; // 1. Import usePathname
import { NAV_LINKS } from '../constants';
import EnquireModal from './EnquireModal'; 


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [rotatingIndex, setRotatingIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // 2. Get current path
  const pathname = usePathname(); 

  const rotatingLinks = NAV_LINKS.filter(
    (link) => link.label === 'Blogs' || link.label === 'Media'
  );

    const isRotatingActive = rotatingLinks.some(link => 
    pathname === link.href || (pathname?.startsWith(link.href) && link.href !== '/')
  );

  const staticLinks = NAV_LINKS.filter(
    (link) => link.label !== 'Blogs' && link.label !== 'Media'
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setRotatingIndex((prev) => (prev === 0 ? 1 : 0));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 600) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

// Helper function to determine active class
  const getLinkClass = (path: string, baseClass: string, activeClass = 'text-blue-500', inactiveClass = 'text-[#1a1a1a]') => {
    const isActive = pathname === path || (pathname?.startsWith(path) && path !== '/');
    
    return `${baseClass} ${isActive ? activeClass : inactiveClass}`;
  };

  return (
    <section>
      <header className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${isScrolled || isOpen ? 'bg-white' : 'bg-white/80'}`}>
        <div className="w-full px-2 md:px-4 lg:container lg:mx-auto lg:px-9 xl:px-20  h-[60px] flex items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="relative w-28 h-20 md:w-36 md:h-18 flex-shrink-0 mr-8 mt-5">
           <img
        src="
            https://irarealty.in/assets/images/Layer_1.png"
        alt="Logo"
  
         
      />
          </Link>

          {/* =======================
              DESKTOP NAVIGATION
             ======================= */}
          <div className="hidden lg:flex items-center gap:6 xl:gap-8 ">
            <nav className="flex gap-8">
              {staticLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  // 3. Apply conditional styling based on pathname
                  className={getLinkClass(
                    link.href, 
                    "font-medium text-[16.5px] hover:text-blue-500 focus:text-blue-500 active:text-blue-500 transition-colors"
                  )}
                >
                  {link.label}
                </Link>
              ))}

              {/* Rotating Link */}
              <div className="w-[60px] text-center">
                <Link
                  href={rotatingLinks[rotatingIndex].href}
                  // REPLACE THE CLASSNAME WITH THIS:
                  className={`inline-block font-semibold text-[17px] hover:text-blue-500 transition-colors ${
                    isRotatingActive ? 'text-blue-500' : 'text-[#1a1a1a]'
                  }`}
                >
                  {rotatingLinks[rotatingIndex].label}
                </Link>
              </div>
            </nav>

            {/* CTA Button (Desktop) */}
            <button
              suppressHydrationWarning={true}
              onClick={() => setIsModalOpen(true)}
              className="bg-[#3A2A78] hover:bg-[#2c1f5b] text-white px-2 py-2 rounded-[4px] text-[16px] font-semibold transition-colors shadow-md cursor-pointer"
            >
              Enquire Now
            </button>
          </div>

          {/* =======================
              MOBILE MENU BUTTON
             ======================= */}
          <button
            suppressHydrationWarning={true}
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-[#1a1a1a] p-2 -mr-2 focus:outline-none"
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* =======================
            MOBILE MENU DROPDOWN
           ======================= */}
        {isOpen && (
          <div className="lg:hidden absolute top-[60px] left-0 w-full bg-white border-t border-gray-100 shadow-lg py-6 flex flex-col px-6 gap-4 h-137.5">

            <nav className="flex flex-col gap-4">
              {staticLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  // 4. Apply conditional styling for mobile
                  className={getLinkClass(
                    link.href,
                    "font-semibold text-[18px] py-2 border-b border-gray-50  focus:text-blue-500 transition-colors",
                    "text-blue-500", // Mobile active color (optional: distinct from desktop or same)
                    "text-[#1a1a1a]"
                  )}
                >
                  {link.label}
                </Link>
              ))}

              {/* Rotating Link (Mobile) */}
              <Link
                href={rotatingLinks[rotatingIndex].href}
                onClick={() => setIsOpen(false)}
                // REPLACE THE CLASSNAME WITH THIS:
                className={`font-semibold text-[18px] py-2 border-b border-gray-50 hover:text-[#3A2A78] transition-colors ${
                  isRotatingActive ? 'text-[#3A2A78]' : 'text-[#1a1a1a]'
                }`}
              >
                {rotatingLinks[rotatingIndex].label}
              </Link>
            </nav>

            {/* CTA Button (Mobile) */}
            <div className="mt-4">
              <button
                suppressHydrationWarning={true}
                onClick={() => {
                  setIsOpen(false);
                  setIsModalOpen(true);
                }}
                className="block w-full text-center bg-[#3A2A78] hover:bg-[#2c1f5b] text-white px-6 py-3 rounded-[4px] text-[16px] font-medium transition-colors shadow-md"
              >
                Enquire Now
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Render the Modal Component */}
      <EnquireModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </section>
  );
};

export default Navbar;