"use client";

import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';
import { FOOTER_LINKS, CONTACT_INFO } from '../constants'; // Ensure this path is correct based on your folder structure
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaYoutube, } from 'react-icons/fa';
import { AiFillInstagram } from 'react-icons/ai';
import CPRegistration from './CPRegistration'; // Imported from the same folder (layout)

// Define the shape of country data
interface CountryInfo {
  code: string;
  dial: string;
  name: string;
}

const countryCodes: CountryInfo[] = [
  { code: 'IN', dial: '+91', name: 'India' },
  { code: 'US', dial: '+1', name: 'United States' },
  { code: 'CA', dial: '+1', name: 'Canada' },
  { code: 'GB', dial: '+44', name: 'United Kingdom' },
  { code: 'AU', dial: '+61', name: 'Australia' },
  { code: 'AE', dial: '+971', name: 'UAE' },
  { code: 'SG', dial: '+65', name: 'Singapore' },
  { code: 'DE', dial: '+49', name: 'Germany' },
  { code: 'FR', dial: '+33', name: 'France' },
  { code: 'SA', dial: '+966', name: 'Saudi Arabia' },
  { code: 'QA', dial: '+974', name: 'Qatar' },
];

const Footer = () => {
  // --- STATE FOR MODAL ---
  const [isModalOpen, setIsModalOpen] = useState(false);

  // --- STATE FOR COUNTRY DROPDOWN ---
  const [selectedCountry, setSelectedCountry] = useState<CountryInfo>(countryCodes[0]);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Handle clicking outside to close dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // --- STYLING VARIABLES ---
  const inputClasses = "w-full bg-white px-3 py-3 rounded-[2px] outline-none text-[14px] text-gray-700 placeholder:text-gray-400 transition-colors h-[45px] border-b-2 border-[#2e2458] focus:border-blue-300 focus:border-3   ";
  
  // New style for the Custom Dropdown Trigger (Matched to Footer Input style)
  const dropdownTriggerClasses = "bg-white flex items-center justify-between px-2 h-[45px] border-b-2 border-[#2e2458] rounded-[2px] cursor-pointer min-w-[90px] relative select-none";

  const headerClasses = "font-bold text-[#1a1a1a] uppercase tracking-wider text-[15px] mb-3";
  const textClasses = "text-[15px] text-gray-500 leading-[1.8]";
  const linkClasses = "hover:text-blue-500 transition-colors text-left cursor-pointer";

  return (
    <footer className="bg-[#F8F9FB] pt-12 md:pt-16 text-[#333333] font-sans relative">
      
      {/* --- CP REGISTRATION MODAL --- */}
      <CPRegistration 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />

      <div className="container mx-auto px-6 lg:px-12">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 mb-12">
          
          {/* --- ENQUIRE FORM --- */}
          <div className="order-first md:order-last lg:order-last lg:col-span-3">
             <h3 className={`${headerClasses} text-center lg:text-left`}>ENQUIRE NOW</h3>
             <form className="space-y-4 bg-[#ebeaf2] p-6 rounded-lg shadow-sm" onSubmit={(e) => e.preventDefault()}>
               
               {/* Select Project */}
               <div className="relative">
                 <select 
                   className={`${inputClasses} appearance-none pr-12 cursor-pointer text-gray-600 `}
                   defaultValue=""
                   suppressHydrationWarning
                 >
                   <option value="">Select Project</option>
                   <option value="aspiration">Aspiration</option>
                   <option value="miracle">Miracle</option>
                   <option value="m3">M3</option>
                   <option value="elevate">IRA - Elevate</option>
                   <option value="areocity">Areocity</option>
                   <option value="gateway">Gateway Tower</option>
                   <option value="farm-life">Farm Life</option>
                   <option value="the-square">IRA - The Square</option>
                   <option value="moonglade">MOONGLADE</option>
                   <option value="by-the-banks">IRA - By The Banks</option>
                   <option value="urban-ranch">IRA - Urban Ranch</option>
                   <option value="ripples">IRA Ripples</option>
                   <option value="nilay">IRA Nilay</option>
                 </select>
                 <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-400">
                   <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                 </div>
               </div>
               
               <input type="text" placeholder="Name" className={inputClasses} suppressHydrationWarning />
               <input type="email" placeholder="Email" className={inputClasses} suppressHydrationWarning />

               {/* --- CUSTOM PHONE INPUT WITH FLAGS --- */}
               <div className="flex">
                 
                 {/* Custom Country Dropdown */}
                 <div className="relative" ref={dropdownRef}>
                   {/* Trigger */}
                   <div 
                     className={dropdownTriggerClasses}
                     onClick={() => setShowDropdown(!showDropdown)}
                   >
                     <div className="flex items-center gap-2">
                       <img 
                         src={`https://flagcdn.com/w40/${selectedCountry.code.toLowerCase()}.png`}
                         alt={selectedCountry.name}
                         className="w-6 h-4 object-cover rounded-[2px]"
                       />
                       <span className="text-[14px] text-gray-700 font-medium">
                         {selectedCountry.dial}
                       </span>
                     </div>
                     <svg className="w-3 h-3 text-gray-500 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                   </div>

                   {/* Dropdown Options */}
                   {showDropdown && (
                     <div className="absolute top-full left-0 mt-1 w-[250px] bg-white border border-gray-200 shadow-xl rounded-[4px] max-h-[200px] overflow-y-auto z-50">
                       {countryCodes.map((country) => (
                         <div 
                           key={country.code}
                           className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 cursor-pointer transition-colors border-b border-gray-50 last:border-0"
                           onClick={() => {
                             setSelectedCountry(country);
                             setShowDropdown(false);
                           }}
                         >
                           <img 
                             src={`https://flagcdn.com/w40/${country.code.toLowerCase()}.png`}
                             alt={country.name}
                             className="w-6 h-4 object-cover shadow-sm"
                           />
                           <span className="text-[14px] text-gray-700 font-medium w-10">
                             {country.dial}
                           </span>
                           <span className="text-[12px] text-gray-500 truncate">
                             {country.name}
                           </span>
                         </div>
                       ))}
                     </div>
                   )}
                 </div>

                 {/* Phone Number Input */}
                 <input type="tel" placeholder="Phone Number" className={inputClasses} suppressHydrationWarning />
               </div>
               {/* ------------------------------------- */}

               <textarea 
                 placeholder="Message" 
                 rows={1} 
                 className={`${inputClasses} h-auto resize-none py-2`}
                 suppressHydrationWarning
               ></textarea>

               <p className="text-[14px] text-gray-500 leading-[1.4] pt-0">
                 I authorize IRA Realty Tech Pvt Ltd and its representatives to Call, SMS, Email or WhatsApp me about its products and offers. This consent overrides any registration for DNC / NDNC.
               </p>

               <div className="flex justify-center mt-3">
                 <button 
                   type="submit" 
                   className="w-fit bg-[#9fa2c6] hover:bg-[#3A2A78] text-white font-medium px-5 py-2 rounded-[4px] transition-colors text-[14px] cursor-pointer"
                   suppressHydrationWarning
                 >
                   Submit
                 </button>
               </div>
             </form>
          </div>

          {/* --- CONTACT INFO --- */}
          <div className="lg:col-span-3 space-y-8 lg:space-y-4">
            <div>
                <h3 className={headerClasses}>CONTACT</h3>
                <div className={`space-y-2 ${textClasses}`}>
                  <p><span className="font-bold text-gray-700">Email:</span> {CONTACT_INFO.email}</p>
                  <p><span className="font-bold text-gray-700">Phone:</span> {CONTACT_INFO.phone}</p>
                  <p className="leading-relaxed">
                    <span className="font-bold text-gray-700">Location:</span> {CONTACT_INFO.address}
                  </p>
                  {/* <p>
                    <span className="font-bold text-gray-700">H.No:</span> {CONTACT_INFO.houseno}
                  </p> */}
                </div>
            </div>

            <div>
                <h4 className={headerClasses}>FOR USA & CANADA ENQUIRIES</h4>
                <div className={`space-y-2 ${textClasses}`}>
                    <p><span className="font-bold text-gray-700">Email:</span> {CONTACT_INFO.usaEmail}</p>
                    <p><span className="font-bold text-gray-700">Phone:</span> {CONTACT_INFO.usaPhone}</p>
                </div>
            </div>
          </div>

          {/* --- LINKS GRID --- */}
          <div className="col-span-1 lg:col-span-6 grid grid-cols-2 md:grid-cols-3 gap-8">
            
            {/* Column 2: Projects */}
            <div>
              <h3 className={headerClasses}>PROJECTS</h3>
              <ul className={textClasses}>
                {FOOTER_LINKS.projects.map((link) => (
                  <li key={link.label} className="mb-1">
                    <Link href={link.href} className={linkClasses}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: IRA Reality (WITH MODAL LOGIC) */}
            <div>
              <h3 className={headerClasses}>IRA REALITY</h3>
              <ul className={textClasses}>
                {FOOTER_LINKS.iraRealty.map((link) => (
                  <li key={link.label} className="mb-1">
                    {/* Check if href is the CP Registration ID */}
                    {link.href === '#cp-registration' ? (
                       <button 
                         onClick={() => setIsModalOpen(true)}
                         className={linkClasses}
                         type="button"
                       >
                         {link.label}
                       </button>
                    ) : (
                      <Link href={link.href} className={linkClasses}>
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>

             {/* Column 4: Resources */}
             <div className="col-span-2 md:col-span-1">
              <h3 className={headerClasses}>RESOURCES</h3>
              <ul className={textClasses}>
                {FOOTER_LINKS.resources.map((link) => (
                  <li key={link.label} className="mb-1">
                    <Link href={link.href} className={linkClasses}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>

        {/* --- Social Icons --- */}
        <div className="flex justify-center gap-8 mb-10 border-t border-gray-100 pt-8 lg:border-none lg:pt-0">
          <a href="https://www.facebook.com/IRARealtyIndia" target='_blank' rel="noreferrer" className="text-[#362a82] text-[28px] hover:text-gray-500 transition-opacity"><FaFacebookF /></a>
          <a href="https://x.com/irarealtyindia" target='_blank' rel="noreferrer" className="text-[#362a82] text-[28px] hover:text-gray-500 transition-opacity"><FaTwitter /></a>
          <a href="https://www.linkedin.com/company/irarealtyindia/" target='_blank' rel="noreferrer" className="text-[#362a82] text-[28px] hover:text-gray-500 transition-opacity"><FaLinkedinIn /></a>
          <a href="https://www.youtube.com/channel/UC7fWHYHpQhJzFTjtEBchDuQ" target='_blank' rel="noreferrer" className="text-[#362a82] text-[28px] hover:text-gray-500 transition-opacity"><FaYoutube /></a>
          <a href="https://www.instagram.com/irarealtyindia" target='_blank' rel="noreferrer" className="text-[#362a82] text-[28px] hover:text-gray-500 transition-opacity"><AiFillInstagram /></a>
        </div>

        {/* --- Bottom Footer Bar --- */}
        <div className="bg-[#F2F4F8] -mx-6 lg:-mx-35 px-6 lg:px-12 py-6 border-t border-gray-200">
          <div className="container mx-auto flex flex-col md:flex-row justify-between items-center text-[14px] text-gray-600 font-medium text-center md:text-left gap-4">
             <div className="flex flex-wrap justify-center gap-x-2 gap-y-1">
                <Link href="/privacy-policy" className="hover:text-[#3A2A78]">Privacy Policy</Link> 
                <span className="hidden md:inline">|</span>
                <Link href="/terms-and-conditions" className="hover:text-[#3A2A78]">Terms & Conditions</Link> 
                <span className="hidden md:inline">|</span>
                <Link href="/refund-and-cancelation-conditions" className="hover:text-[#3A2A78]">Refund & Cancellation Policy</Link>
             </div>
             <p className='text-base'>Powered By {" "}
              <span className="text-[#F5A623] font-bold">
                <a href="https://www.irax.in/" target='_blank' rel="noreferrer">Irax</a>
              </span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;