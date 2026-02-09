"use client";

import { useState } from "react";

type MediaItem = {
  id: number;
  image: string;
  language: "Telugu" | "English";
  description: string;
  date: string;
  link: string;
  buttonText: string;
};

const mediaData: MediaItem[] = [
  
  {
    id: 1,
    image: "/media images/1.jpg",
    language: "Telugu",
    description: "",
    date: "Sakshi | 08th May 2021",
    link: "https://facebook.com/post1",
     buttonText: "View Article",
  },
  {
    id: 2,
    image: "/media images/2.jpg",
    language: "Telugu",
    description: "",
    date: "Sakshi | 08th May 2021",
    link: "https://indianexpress.com/article1",
    buttonText: "View Article",
  },
  {
    id: 3,
    image: "/media images/3.jpeg",
    language: "English",
    description: "we see great potential in the area and believe we can create valuations to the tune of RS 1000 crores here,say MR.Narsi Reddy CMRF IRA Realty",
    date: "Telangana Today| 12th April 2021",
    link: "https://telanganatoday.com/jll-facilitates-53-acres-land-deal-for-ira-realty-at-hyderabad",
    buttonText: "View Article",
  },
  {
    id: 4,
    image: "/media images/4.jpg",
    language: "English",
    description: "IRA Realty donates INR 25lakhs to CMRF Indian Express",
    date: "Indian Express | 25th April 2021",
    link: "https://www.facebook.com/IRARealtyIndia/photos/a.141970087236748/211208010312955/?type=3&theater",
    buttonText: "View Article",
  },
  {
    id: 5,
    image: "/media images/5.jpg",
    language: "English",
   description: "IRA Realty donates INR 25lakhs to CMRF Indian Express",
    date: "Indian Express | 25th April 2021",
    link: "https://www.facebook.com/IRARealtyIndia/photos/a.141970087236748/212250966875326/?type=3&theater",
   buttonText: "View Article",
  },
  {
    id: 6,
    image: "/media images/6.jpg",
    language: "English",
    description: "IRA Realty donates INR 25lakhs to CMRF Indian Express",
    date: "Indian Express | 25th April 2021",
    link: "https://www.facebook.com/IRARealtyIndia/photos/a.141970087236748/212250296875393/?type=3&theater",
    buttonText: "View Article",
  },
  {
    id: 7,
    image: "/media images/7.jpg",
    language: "Telugu",
description: "IRA Realty donates INR 25lakhs to CMRF Indian Express",
    date: "Indian Express | 25th April 2021",
    link: "https://www.facebook.com/IRARealtyIndia/photos/a.141970087236748/212252366875186/?type=3&theater",
   buttonText: "View Article",
  },
  {
    id: 8,
    image: "/media images/8.jpg",
    language: "English",
  description: "IRA Realty donates INR 25lakhs to CMRF Indian Express",
    date: "Indian Express | 25th April 2021",
    link: "https://startupsuccessstories.in/ira-realty-donates-rs-25-lakh-to-cmrf/",
    buttonText: "View Article",
  },
  {
    id: 9,
    image: "/media images/9.jpg",
    language: "English",
   description: "IRA Realty donates INR 25lakhs to CMRF Indian Express",
    date: "Indian Express | 25th April 2021",
    link: "https://www.uniindia.com/GenericErrorPage.htm?aspxerrorpath=/article/news.aspx",
    buttonText: "View Article",
  },
  {
    id: 10,
    image: "/media images/10.jpg",
    language: "Telugu",
  description: "IRA Realty donates INR 25lakhs to CMRF Indian Express",
    date: "Indian Express | 25th April 2021",
    link: "https://www.facebook.com/IRARealtyIndia/photos/a.141970087236748/212230003544089/?type=3&theater",
    buttonText: "View Article",
  },
  {
    id: 11,
    image: "/media images/11.jpg",
    language: "Telugu",
    description: "IRA Realty donates INR 25lakhs to CMRF Indian Express",
    date: "Indian Express | 25th April 2021",
    link: "https://www.facebook.com/IRARealtyIndia/photos/a.141970087236748/212238306876592/?type=3&theater",
     buttonText: "View Article",
  },
  {
    id: 12,
    image: "/media images/12.jpg",
    language: "Telugu",
    description: "IRA Realty donates INR 25lakhs to CMRF Indian Express",
    date: "Indian Express | 25th April 2021",
    link: "https://www.facebook.com/IRARealtyIndia/photos/a.141970087236748/212255823541507/?type=3&theater",
    buttonText: "View Article",
  },
  {
    id: 13,
    image: "/media images/13.jpg",
    language: "English",
   description: "IRA Realty donates INR 25lakhs to CMRF Indian Express",
    date: "Indian Express | 25th April 2021",
    link: "https://www.thehansindia.com/telangana/hyderabad-industrialists-join-fight-against-corona-with-donations-to-cmrf-614985",
    buttonText: "View Article",
  },
  {
    id: 14,
    image: "/media images/14.jpg",
    language: "English",
   description: "IRA Realty donates INR 25lakhs to CMRF Indian Express",
    date: "Indian Express | 25th April 2021",
    link: "https://archive.siasat.com/news/combating-covid-industrialists-come-forward-feed-poor-1867853/",
    buttonText: "View Article",
  },
  {
    id: 15,
    image: "/media images/15.jpeg",
    language: "Telugu",
    description: "IRA Realty Tech is officially on board with the Telangana Government's prestigious Event 8th edition of the Telangana Golf Master Tournament as the Title Sponsor.",
    date: "News Article |8th November 2022",
    link: "https://irarealty.in/media",
    buttonText: "View Article",
  },
  {
    id: 16,
    image: "/media images/16.jpeg",
    language: "Telugu",
   description: "IRA Realty Tech is officially on board with the Telangana Government's prestigious Event 8th edition of the Telangana Golf Master Tournament as the Title Sponsor.",
    date: "News Article |8th November 2022",
    link: "https://mint.com/article9",
    buttonText: "View Article",
  },
  {
    id: 17,
    image: "/media images/17.jpeg",
    language: "English",
    description: "Mane-Led Team win pro-am event Telangana Golconda Master 2022 ",
    date: "|11th November 2022",
    link: "https://tribune.com/article10",
    buttonText: "View Article",
  },
  {
    id: 18,
    image: "/media images/18.jpeg",
    language: "English",
    description: "Udayan Mane team win ",
    date: "News Article | 11th November 2022",
    link: "https://outlookbusiness.com/article11",
    buttonText: "View Article",
  },
  {
    id: 19,
    image: "/media images/19.jpeg",
    language: "English",
  description: "Udayan Mane team win Victory ",
    date: "News Article | 11th November 2022",
    link: "https://irarealty.in/media",
    buttonText: "View Article",
  },
];

export default function MediaPage() {
  const [filter, setFilter] = useState("All");

  const filteredMedia =
    filter === "All"
      ? mediaData
      : mediaData.filter((item) => item.language === filter);

  return (
    <main className="bg-white">

      {/* HERO */}
      <section className="relative h-[55vh] md:h-[40vh]">
  {/* Background Image */}
  <img
    src="/media images/97b61475b8bab3773df0b2aedaf3aba4.jpg"
    className="absolute inset-0 w-full h-full object-cover"
  />

  {/* Overlay Content */}
  <div className="
      absolute 
      top-1/2 left-1/2 
      -translate-x-1/2 -translate-y-1/2
      md:top-16 md:left-24 md:translate-x-0 md:translate-y-0
      w-[90%] md:w-auto
      backdrop-blur-md bg-black/50 
      text-white 
      p-6 md:p-8 
      rounded-xl
    "
  >
    <h1 className="text-xl md:text-2xl font-serif mb-3">
      MEDIA
    </h1>

    <p className="text-sm md:text-base leading-relaxed md:pr-10">
      STAY UP-TO-DATE WITH OUR LATEST NEWS, STORIES AND HAPPENINGS
      FROM IRA REALTY
    </p>
  </div>
</section>


     {/* ================= FEATURED MEDIA ================= */}
 <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-14 max-w-4xl mx-auto">
            <h2 className="text-4xl font-serif text-[#2c2c8c] text-center md:text-left mb-6 md:mb-0">
              FEATURED MEDIA
            </h2>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="border border-gray-300 px-6 py-4 rounded-lg text-ms  hover:border-sky-500
             focus:outline-none 
             
             focus:ring-4 focus:ring-sky-200
             transition-all duration-200"
            >
              <option value="All">All</option>
              <option value="English">English</option>
              <option value="Telugu">Telugu</option>
            </select>
          </div>
<div className="  grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
  {filteredMedia.map((item) => (
    <div
      key={item.id}
      className="relative group bg-white rounded-lg overflow-hidden"
    >
      {/* Image Wrapper */}
      <div className="w-full h-[350px] flex items-center justify-center bg-white overflow-hidden">
        <img
          src={item.image}
          alt={`Newspaper clipping - ${item.date}`}
          className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-end p-4 text-white">
        <p className="text-sm mb-1 line-clamp-3">
          {item.description || "Read the full story"}
        </p>
        <p className="text-xs mb-2 text-gray-300">{item.date}</p>
        <a
          href={item.link.trim()}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#2c2c8c] px-4 py-1.5 rounded-md text-sm w-fit hover:bg-[#1a1a66]"
        >
          {item.buttonText}
        </a>
      </div>
    </div>
  ))}
</div>




        </div>
      </section>

    </main>
  );
}
