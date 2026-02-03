"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Dumbbell,
  Waves,
  Table2,
  LayoutGrid,
  Users,
  BedDouble,
  Utensils,
  Home,
  Map,
  Building,
} from "lucide-react";

/* ---------- AMENITY ITEM ---------- */
function AmenityItem({ icon: Icon, text }) {
  return (
    <div className="flex items-start gap-3 text-[15px] text-[#3f3f3f]">
      <Icon size={18} className="text-orange-400 mt-1 shrink-0" />
      <span>{text}</span>
    </div>
  );
}

/* ---------- PROJECT HIGHLIGHT ITEM ---------- */
function HighlightItem({ icon, title, value }) {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="flex items-center justify-center mb-5">
        <img src={icon} className="w-20 h-20 object-contain mix-blend-multiply" />
      </div>
      <p className="text-sm text-gray-500 mb-1">{title}</p>
      <p className="text-sm font-medium text-[#8b6b2e]">{value}</p>
    </div>
  );
}

export default function ApartmentDetailPage() {
  /* ---------- HERO SLIDER ---------- */
  const slides = [
    "/images/ira-nilay/slide/ira-nilay1.jpg",
    "/images/ira-nilay/slide/ira-nilay2.jpg",
    "/images/ira-nilay/slide/ira-nilay3.jpg",
  ];
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setCurrent((p) => (p + 1) % slides.length),
      3000
    );
    return () => clearInterval(id);
  }, []);

  /* ---------- AMENITIES ---------- */
  const [activeAmenity, setActiveAmenity] = useState("indoor");

  const slideCaptions = [
  "Where every journey feels just around the corner.",
  "Mindfully designed & crafted for modern family living.",
  "A peaceful address crafted for elevated everyday living.",
];


  return (
    <main className="bg-white">
     
      {/* ================= HERO ================= */}
      <section className="relative h-[100vh] overflow-hidden">
  {slides.map((img, i) => (
    <img
      key={i}
      src={img}
      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
        current === i ? "opacity-100" : "opacity-0"
      }`}
    />
  ))}

  {/* dark overlay ONLY for slide 1 & 2 */}
  {(current === 0 || current === 1) && (
    <div className="absolute inset-0 bg-black/20" />
  )}

  {/* ---------- SLIDE 1 : FULL CONTENT ---------- */}
  {current === 0 && (
    <div className="absolute top-24 left-6 md:left-12 max-w-xl backdrop-blur-md bg-black/50 text-white p-8 rounded-xl">
      <h1 className="text-3xl font-serif mb-4 tracking-wide">
        IRA NILAY
      </h1>

      <p className="text-sm mb-4">
        Open for booking 3BHK Apartments @ East Pocharam, Hyderabad
      </p>

      <p className="text-sm leading-7 text-gray-200 mb-6">
        IRA Nilay offers unmatched connectivity to top schools, universities,
        SEZs, hospitals, shopping hubs, and key highways, making it a perfect
        address for families and professionals.
      </p>

      <button className="bg-[#2f2b7c] px-6 py-3 rounded-md text-sm">
        Enquire Now
      </button>
    </div>
  )}

  {/* ---------- SLIDE 2 : ONLY NAME + BUTTON ---------- */}
  {current === 1 && (
    <div className="absolute top-28 left-6 md:left-12 max-w-md backdrop-blur-md bg-black/50 text-white p-8 rounded-xl">
      <h1 className="text-3xl font-serif mb-6 tracking-wide">
        IRA REALTY
      </h1>

      <button className="bg-[#2f2b7c] px-6 py-3 rounded-md text-sm">
        Enquire Now
      </button>
    </div>
  )}

  {/* ---------- BOTTOM SLIDER STRIP (ALL SLIDES) ---------- */}
   <div className="absolute bottom-0 left-0 w-full flex h-[50px]">
  {/* Yellow bar – full width */}
  <div className="bg-[#FFC107] w-[55%] min-w-[260px] flex items-center justify-center gap-4 text-sm font-medium">
    <span className="cursor-pointer">←</span>
    <span>{current + 1} / {slides.length}</span>
    <span className="cursor-pointer">→</span>
  </div>

  {/* White caption */}
  <div className="flex-1 bg-white px-8 flex items-center text-sm text-gray-700">
    {slideCaptions[current]}
  </div>
   </div>

      </section>


      {/* ================= PROJECT HIGHLIGHTS ================= */}
      <section className="w-[92%] md:w-[85%] mx-auto py-28 text-center">
        <h2 className="text-4xl font-serif text-[#2f2b7c] mb-4">
          PROJECT HIGHLIGHTS
        </h2>

        <p className="text-sm mb-6">RERA NO: P02200009606</p>

        <div className="inline-block bg-[#FFC107] text-white px-10 py-3 rounded-lg mb-10 text-sm font-medium">
          4499/sft Onwards
        </div>

        <p className="max-w-4xl mx-auto text-gray-600 text-sm leading-7 mb-20">
          IRA Nilay is a premium low-rise G+5 gated community in East Pocharam, Hyderabad, offering 100% spacious 3 BHK homes across 6 towers on a 7-acre campus. With 60% open spaces, a 23,000 sq. ft clubhouse, and top-tier amenities like a supermarket, gym, mini theatre, and yoga studio, it combines comfort, connectivity, and smart investment value. It's just minutes from major SEZs, schools, and the ORR.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-20 gap-x-10">
          <HighlightItem icon="/images/ira-nilay/projecthighlights/large-icon1.jpg" title="Project area" value="7 Acres" />
          <HighlightItem icon="/images/ira-nilay/projecthighlights/large-icon2.jpg" title="Number of Flats" value="425" />
          <HighlightItem icon="/images/ira-nilay/projecthighlights/large-icon3.jpg" title="Apartment size" value="1,555 – 1,855 sq.ft" />
          <HighlightItem icon="/images/ira-nilay/projecthighlights/large-icon4.jpg" title="Parking" value="Single level" />
          <HighlightItem icon="/images/ira-nilay/projecthighlights/large-icon5.jpg" title="Apartments" value="3 BHK" />
          <HighlightItem icon="/images/ira-nilay/projecthighlights/large-icon6.jpg" title="Towers" value="6 Towers, G+5" />
          <HighlightItem icon="/images/ira-nilay/projecthighlights/large-icon7.jpg" title="Clubhouse" value="23,000 sq.ft" />
          <HighlightItem icon="/images/ira-nilay/projecthighlights/large-icon8.jpg" title="Approved by" value="RERA" />
        </div>
      </section>

     

      {/* ================= ELEVATE ================= */}
      <section className="w-[92%] md:w-[85%] mx-auto py-24 grid md:grid-cols-2 gap-16 items-center">
  {/* LEFT CONTENT */}
  <div>
    <h2 className="text-4xl font-serif text-[#2f2b7c] mb-6">
      ELEVATE EVERYDAY <br /> LIVING AT NILAY!
    </h2>

    <p className="text-sm text-gray-600 mb-6 leading-7 max-w-xl">
      What sets you apart is your desire for a life that’s elevated yet grounded.
      At IRA, we understand this pursuit of meaningful living and IRA Nilay is our
      reflection of that understanding. Step into a thoughtfully designed world
      where space, serenity, and smarter choices come together. Welcome to a life
      well lived.
    </p>

    <button className="bg-[#2f2b7c] text-white px-6 py-3 rounded-md text-sm">
      Download Brochure
    </button>
  </div>

  {/* RIGHT IMAGE WITH BACKGROUND */}
  <div className="relative flex justify-center items-center">
    {/* Background Shape */}
    <div
      className="absolute w-[600px] h-[420px] bg-no-repeat bg-contain bg-center"
      style={{
        backgroundImage: "url('/images/ira-nilay/download.jpg')",
      }}
    />

    {/* Foreground Image */}
    <img
      src="/images/ira-nilay/elevate.jpg"
      alt="Elevate Living"
      className="relative z-10 w-[460px] rounded-xl shadow-lg"
    />
  </div>
      </section>



      {/* ================= AMENITIES ================= */}
      <section className="w-[92%] md:w-[85%] mx-auto py-24">
        <h2 className="text-4xl font-serif text-[#2f2b7c] text-center mb-16">
          AMENITIES
        </h2>

        <div className="grid md:grid-cols-[260px_1fr]">
          <div className="border bg-white flex flex-col items-center justify-center gap-10 py-16">
            <button
              onClick={() => setActiveAmenity("indoor")}
              className={`text-sm ${
                activeAmenity === "indoor"
                  ? "text-[#2f2b7c] font-medium"
                  : "text-gray-500"
              }`}
            >
              Indoor
            </button>
            <div className="w-24 h-px bg-gray-300" />
            <button
              onClick={() => setActiveAmenity("outdoor")}
              className={`text-sm ${
                activeAmenity === "outdoor"
                  ? "text-[#2f2b7c] font-medium"
                  : "text-gray-500"
              }`}
            >
              Outdoor
            </button>
          </div>

          <div className="bg-[#FFF3EC] px-14 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-14 gap-y-10">
            {activeAmenity === "indoor" && (
              <>
                <AmenityItem icon={Dumbbell} text="Gym & Fitness studio" />
                <AmenityItem icon={Waves} text="Swimming Pool with kids pool" />
                <AmenityItem icon={Table2} text="Table Tennis" />
                <AmenityItem icon={LayoutGrid} text="Carrom & Chess" />
                <AmenityItem icon={Users} text="Banquet Hall" />
                <AmenityItem icon={Home} text="Yoga & Meditation Room" />
                <AmenityItem icon={Utensils} text="Cafe" />
                <AmenityItem icon={BedDouble} text="Guest Room" />
              </>
            )}

            {activeAmenity === "outdoor" && (
              <>
                <AmenityItem icon={Map} text="Jogging / Walking tracks" />
                <AmenityItem icon={Users} text="Children play area" />
                <AmenityItem icon={Dumbbell} text="Outdoor gym" />
                <AmenityItem icon={LayoutGrid} text="Badminton court" />
                <AmenityItem icon={Building} text="Amphitheatre" />
                <AmenityItem icon={Home} text="Gazebos" />
              </>
            )}
          </div>
        </div>
      </section>

      {/* ================= SPECIFICATIONS ================= */}
      <section className="w-[92%] md:w-[85%] mx-auto py-28">
  <h2 className="text-4xl font-serif text-[#2f2b7c] text-center mb-20">
    SPECIFICATIONS
  </h2>

  <div className="grid md:grid-cols-3 gap-x-20 gap-y-24">
    {[
      {
        title: "FLOORING",
        icon: "/images/ira-nilay/specifications/iraAspiration-specifications-icon1.png",
        desc: `Car Parking: VDF Flooring. 600 X 600 GVT Tiles of Varmora, Qutone or equivalent in Drawing, Dining, Living, Bedrooms and Kitchen. Combination of Tiles in Lobby areas, Corridor and Lift Walls, Granite in Staircase`,
      },
      {
        title: "KITCHEN",
        icon: "/images/ira-nilay/specifications/iraAspiration-specifications-icon2.png",
        desc: `Provision for Designer Modular Kitchen. Electrical points to suit the electrical appliances needed in the kitchen. Provision for municipal water and domestic water is provided. Provision for fixing water purifier, exhaust fan, hob, and chimney is provided.`,
      },
      {
        title: "TOILETS",
        icon: "/images/ira-nilay/specifications/iraAspiration-specifications-icon3.png",
        desc: `300 X 300 Anti-skid Ceramic Flooring tiles & 450 X 300 Ceramic tiles for Dadoing. Wall Mounted EWC and Washbasin in all Toilets. Single Lever Diverter with shower, all C.P fittings of Jaquar, Hindware or equivalent.`,
      },
      {
        title: "DOORS",
        icon: "/images/ira-nilay/specifications/iraAspiration-specifications-icon4.png",
        desc: `Main door with seasoned hardwood frame finished with designer veneer shutter. Internal doors with hardwood frames and flush shutters finished in PU paint.`,
      },
      {
        title: "PAINTS",
        icon: "/images/ira-nilay/specifications/iraAspiration-specifications-icon5.png",
        desc: `Internal walls with two coats of smooth lappam and premium emulsion paint. Exterior with textured paint and acrylic-based paint.`,
      },
      {
        title: "ELECTRICAL",
        icon: "/images/ira-nilay/specifications/iraAspiration-specifications-icon6.png",
        desc: `Concealed copper wiring in PVC conduits with adequate electrical points. Power points for refrigerator, cooking range, chimney, and water purifier.`,
      },{
        title: "TELECOM/INTERNET",
        icon: "/images/ira-nilay/specifications/iraAspiration-specifications-icon7.png",
        desc: `Every home is future-ready with provision for telephone points in the living/drawing area and the master bedroom. Internet connectivity provisions are made for each flat, ensuring seamless access to broadband or fiber networks. Cable TV connections are also provided in the living/drawing area and the master bedroom, offering full entertainment readiness.`,
      },{
        title: "FIRE SAFETY",
        icon: "/images/ira-nilay/specifications/iraAspiration-specifications-icon10.png",
        desc: `The project will be equipped with comprehensive fire safety systems as per the latest fire department norms, ensuring resident safety through planned detection, suppression, and evacuation measures`,
      },
      {
        title: "WTP & STP",
        icon: "/images/ira-nilay/specifications/iraAspiration-specifications-icon11.png",
        desc: `A sewage treatment plant (STP) of adequate capacity will be installed within the project premises, in compliance with regulatory norms. Treated water from the STP will be utilized for landscaping and flushing, promoting water conservation. Additionally, the water supply system includes an underground sump and overhead tanks (OHT) designed to store both municipal and domestic water. A hydro-pneumatic system ensures consistent water pressure across all units.`,
      },
      {
        title: "GENERATOR",
        icon: "/images/ira-nilay/specifications/iraAspiration-specifications-icon12.png",
        desc: `IRA Nilay offers 100% DG power backup for all common areas and individual flats, including support for essential appliances such as air conditioners and geysers. This ensures uninterrupted comfort and convenience even during power outages.`,
      }
    ].map((item, i) => (
      <div key={i} className="text-center">
        <div className="flex items-center justify-center mb-6">
          <img
            src={item.icon}
            className="w-20 h-20 object-contain mix-blend-multiply"
          />
        </div>

        <h4 className="text-sm font-semibold tracking-wide mb-3">
          {item.title}
        </h4>

        <p className="text-sm text-gray-600 leading-7">
          {item.desc}
        </p>
      </div>
    ))}
  </div>
      </section>

    </main>
  );
}
