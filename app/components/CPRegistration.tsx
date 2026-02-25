"use client";

import { useEffect, useState, useRef } from "react";

interface CPRegistrationProps {
  isOpen: boolean;
  onClose: () => void;
}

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

export default function CPRegistration({ isOpen, onClose }: CPRegistrationProps) {
  // --- STATE MANAGEMENT ---
  const [phoneCountry, setPhoneCountry] = useState<CountryInfo>(countryCodes[0]);
  const [altPhoneCountry, setAltPhoneCountry] = useState<CountryInfo>(countryCodes[0]);
  
  // Track which dropdown is open: 'phone', 'altPhone', or null
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Handle clicking outside to close dropdowns
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!isOpen) return null;

  // --- STYLING VARIABLES ---
  // Updated to match the clean box style in the image
  const inputBaseClasses = "w-full bg-white px-3 py-3 rounded-[2px] border-t border-l border-r border-gray-200 border-b-[3px] border-b-[#3A2A78] focus:border-blue-300 outline-none text-[14px] text-gray-700 placeholder:text-gray-400 transition-colors h-[45px]";
  
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-[2px] transition-opacity" 
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative bg-[#ebeaf2] w-full max-w-[500px] rounded-lg shadow-2xl p-6 md:p-8 z-10 animate-in fade-in zoom-in duration-200 max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <h2 className="text-center text-[#333] font-normal tracking-wide text-[22px] mb-8 uppercase">
          CHANNEL PARTNER
        </h2>

        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
          
          {/* Name */}
          <input 
            type="text" 
            placeholder="Name" 
            className={inputBaseClasses}
            suppressHydrationWarning
          />

          {/* Rera No */}
          <input 
            type="text" 
            placeholder="Rera No" 
            className={inputBaseClasses}
            suppressHydrationWarning
          />

          {/* Email */}
          <input 
            type="email" 
            placeholder="Email" 
            className={inputBaseClasses}
            suppressHydrationWarning
          />

          {/* --- Phone Number Section --- */}
          <div className="relative flex items-center bg-white border border-gray-300 rounded-[2px] h-[50px] focus-within:border-blue-300">
            <div className="relative h-full" ref={dropdownRef}>
              {/* Trigger */}
              <div 
                className="h-full flex items-center px-3 cursor-pointer border-r border-gray-200 min-w-[60px] justify-center gap-1"
                onClick={() => setActiveDropdown(activeDropdown === 'phone' ? null : 'phone')}
              >
                <img 
                  src={`https://flagcdn.com/w40/${phoneCountry.code.toLowerCase()}.png`}
                  alt={phoneCountry.code}
                  className="w-6 h-4 object-cover rounded-[1px]"
                />
                <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </div>

              {/* Dropdown */}
              {activeDropdown === 'phone' && (
                <div className="absolute top-full left-0 mt-1 w-[240px] bg-white border border-gray-200 shadow-xl rounded-[4px] max-h-[200px] overflow-y-auto z-50">
                  {countryCodes.map((country) => (
                    <div 
                      key={country.code}
                      className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50 cursor-pointer border-b border-gray-50"
                      onClick={() => {
                        setPhoneCountry(country);
                        setActiveDropdown(null);
                      }}
                    >
                      <img src={`https://flagcdn.com/w40/${country.code.toLowerCase()}.png`} alt={country.name} className="w-5 h-3" />
                      <span className="text-sm text-gray-600">{country.dial}</span>
                      <span className="text-xs text-gray-400 truncate ml-auto">{country.name}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <input 
              type="tel" 
              placeholder="Phone Number"
              className="flex-1 px-4 h-full outline-none text-[15px] text-gray-700 placeholder:text-gray-500 bg-transparent "
            />
          </div>

          {/* --- OTP Section --- */}
          <div>
            <input 
              type="text" 
              placeholder="OTP" 
              className={inputBaseClasses}
              suppressHydrationWarning
            />
            <div className="mt-2 text-left">
               <button type="button" className="text-[#362a82] text-[13px] hover:underline">
                 Click to get one time Password (OTP)
               </button>
            </div>
          </div>

          {/* --- Alternate Phone Number --- */}
          <div className="relative flex items-center bg-white border border-gray-300 rounded-[2px] h-[50px] focus-within:border-blue-300">
            <div className="relative h-full" ref={dropdownRef}>
              {/* Trigger */}
              <div 
                className="h-full flex items-center px-3 cursor-pointer border-r border-gray-200 min-w-[60px] justify-center gap-1"
                onClick={() => setActiveDropdown(activeDropdown === 'altPhone' ? null : 'altPhone')}
              >
                <img 
                  src={`https://flagcdn.com/w40/${altPhoneCountry.code.toLowerCase()}.png`}
                  alt={altPhoneCountry.code}
                  className="w-6 h-4 object-cover rounded-[1px]"
                />
                <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </div>

              {/* Dropdown */}
              {activeDropdown === 'altPhone' && (
                <div className="absolute top-full left-0 mt-1 w-[240px] bg-white border border-gray-200 shadow-xl rounded-[4px] max-h-[200px] overflow-y-auto z-50">
                  {countryCodes.map((country) => (
                    <div 
                      key={country.code}
                      className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50 cursor-pointer border-b border-gray-50"
                      onClick={() => {
                        setAltPhoneCountry(country);
                        setActiveDropdown(null);
                      }}
                    >
                      <img src={`https://flagcdn.com/w40/${country.code.toLowerCase()}.png`} alt={country.name} className="w-5 h-3" />
                      <span className="text-sm text-gray-600">{country.dial}</span>
                      <span className="text-xs text-gray-400 truncate ml-auto">{country.name}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <input 
              type="tel" 
              placeholder="Alternate Phone Number"
              className="flex-1 px-4 h-full outline-none text-[15px] text-gray-700 placeholder:text-gray-500 bg-transparent"
            />
          </div>

          {/* Disclaimer */}
          <p className="text-[15px] leading-[1.6] text-gray-600 mt-4">
            I authorize IRA Realty Tech Pvt Ltd and its
            representatives to Call, SMS, Email or WhatsApp me
            about its products and offers. This consent overrides
            any registration for DNC / NDNC
          </p>

          {/* Buttons */}
          <div className="flex gap-4 pt-4">
            <button
              onClick={onClose}
              className="flex-1 py-3 rounded-[6px] border border-[#3A2A78] text-[#3A2A78] text-[16px] font-medium  transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-3 rounded-[6px] bg-[#9fa2c6] hover:bg-[#3A2A78] text-white text-[16px] font-medium shadow-sm transition-colors cursor-pointer"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}