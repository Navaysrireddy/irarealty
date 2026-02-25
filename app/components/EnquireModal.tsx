"use client";

import { useEffect, useState, useRef } from "react";

interface EnquireModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectName?: string;
}

interface CountryInfo {
  code: string;
  dial: string;
  name: string;
}

// Interface for the API response data
interface ProjectData {
  id: string;
  title: string;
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

export default function EnquireModal({ isOpen, onClose, projectName }: EnquireModalProps) {
  // --- STATE MANAGEMENT ---
  const [selectedCountry, setSelectedCountry] = useState<CountryInfo>(countryCodes[0]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [projectList, setProjectList] = useState<ProjectData[]>([]); // State for API data
  const dropdownRef = useRef<HTMLDivElement>(null);

  // --- FETCH PROJECT DATA ---
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch("https://irarealty.in/cms/api/getprojectname");
        const data = await response.json();
        
        // Based on your JSON structure: { project: [...], status: "success", msg: "working" }
        if (data && data.project) {
          setProjectList(data.project);
        }
      } catch (error) {
        console.error("Error fetching project names:", error);
      }
    };

    fetchProjects();
  }, []);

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

  // Handle clicking outside the custom dropdown to close it
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!isOpen) return null;

  // --- STYLING VARIABLES ---
  const inputBaseClasses = "w-full bg-white px-3 py-3 rounded-[2px] border-t border-l border-r border-gray-100 border-b-[3px] border-b-[#3A2A78] focus:border-blue-300 outline-none text-[14px] text-gray-700 placeholder:text-gray-400 transition-colors h-[45px]";
  
  // Custom Dropdown Trigger Styles (Matches input styles)
  const dropdownTriggerClasses = "bg-white flex items-center justify-between px-2 h-[45px] border-t border-l border-r border-gray-100 border-b-[3px] border-b-[#3A2A78] rounded-[2px] cursor-pointer min-w-[90px] relative select-none";

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-[2px] transition-opacity" 
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative bg-[#ebeaf2] w-full max-w-[450px] rounded-lg shadow-2xl p-6 z-10 animate-in fade-in zoom-in duration-200 border-b-4 border-[#3A2A78]">
        
        {/* Header */}
        <h2 className="text-center text-[#1a1a1a] font-bold tracking-wider text-[18px] mb-6 uppercase">
          ENQUIRE NOW
        </h2>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          
          {/* Select Project */}
          <div className="relative">
            <select 
              className={`${inputBaseClasses} appearance-none pr-10 cursor-pointer text-gray-700`}
              defaultValue={projectName || ""}
              suppressHydrationWarning
            >
              <option value="">Select Project</option>
              {/* Dynamic Mapping from API Data */}
              {projectList.length > 0 ? (
                projectList.map((proj) => (
                  <option key={proj.id} value={proj.title}>
                    {proj.title}
                  </option>
                ))
              ) : (
                // Fallback option if API hasn't loaded yet or fails
                <option value="" disabled>Loading Projects...</option>
              )}
            </select>
            {/* Custom Arrow Icon */}
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-400">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </div>
          </div>

          {/* Name */}
          <input 
            type="text" 
            placeholder="Name" 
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

          {/* Phone Number Section */}
          <div className="flex">
            
            {/* Custom Country Dropdown */}
            <div className="relative" ref={dropdownRef}>
              {/* Trigger Button (Visible Flag + Code) */}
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
                {/* Tiny Arrow */}
                <svg className="w-3 h-3 text-gray-500 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </div>

              {/* Dropdown Menu (Hidden until clicked) */}
              {showDropdown && (
                <div className="absolute top-full left-0 mt-1 w-[180px] bg-white border border-gray-200 shadow-xl rounded-[4px] max-h-[250px] overflow-y-auto z-50">
                  {countryCodes.map((country) => (
                    <div 
                      key={country.code}
                      className="flex items-center gap-1 px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors border-b border-gray-50 last:border-0"
                      onClick={() => {
                        setSelectedCountry(country);
                        setShowDropdown(false);
                      }}
                    >
                      <span className="text-[14px] text-gray-700 font-medium w-10">
                        {country.dial}
                      </span>
                      <span className="text-[13px] text-gray-500 truncate">
                        {country.name}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            {/* Phone Input Field */}
            <input 
              type="tel" 
              placeholder="Phone Number"
              className={inputBaseClasses}
              suppressHydrationWarning
            />
          </div>

          {/* Message */}
          <textarea 
            rows={2} 
            placeholder="Message" 
            className={`${inputBaseClasses} h-auto resize-none py-2`}
            suppressHydrationWarning
          ></textarea>

          {/* Disclaimer */}
          <p className="text-[14px] leading-[1.4] text-gray-500 text-justify">
            I authorize IRA Realty Tech Pvt Ltd and its representatives to Call, SMS, Email or WhatsApp me about its products and offers. This consent overrides any registration for DNC / NDNC.
          </p>

          {/* Buttons */}
          <div className="flex gap-4 pt-2">
            <button
              onClick={onClose}
              className="flex-1 py-3 rounded-[4px] border border-gray-400 text-gray-600 text-[14px] font-medium hover:bg-gray-100 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-3 rounded-[4px] bg-[#9fa2c6] hover:bg-[#3A2A78] text-white text-[14px] font-medium shadow-sm transition-colors cursor-pointer"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}