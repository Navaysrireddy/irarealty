"use client";

import { useState, useEffect,useRef } from "react";
import { Funnel } from "lucide-react";
import Link from "next/link";


type Blog = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  image: string;

};

export default function BlogPage() {
 const [blogs, setBlogs] = useState<Blog[] | null>(null);
const [loading, setLoading] = useState(true);
const hasFetched = useRef(false);

  const [error, setError] = useState<string | null>(null);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
const uniqueSlugs = new Set();

  
  /* ================= POST: GET EXTENSION KEY ================= */
  async function getExtensionKey() {
    try {
      const res = await fetch(
        "https://extensions.aitopia.ai/extensions/app/get_key",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({

            app_id: "YOUR_APP_ID",
            app_secret: "YOUR_APP_SECRET",
          }),
        }
      );

      const data = await res.json();
      console.log("EXTENSION KEY:", data);
      return data;
    } catch (err) {
      console.error("GET KEY ERROR:", err);
      return null;
    }
  }
useEffect(() => {
  if (hasFetched.current) return;
  hasFetched.current = true;

  const fetchAll = async () => {
    try {
      const [blogsRes,  keyRes] = await Promise.all([
        fetch("https://irarealty.in/cms/api/getBlogList"),
     
        getExtensionKey(), 
      ]);

      /* ===== BLOGS ===== */
      if (!blogsRes.ok) throw new Error("Failed to fetch blogs");
      const blogData = await blogsRes.json();

      const uniqueSlugs = new Set();

      const mappedBlogs: Blog[] = blogData
        .filter((item: any) => item.slug && item.cat_name)
        .filter((item: any) => {
          const normalizedSlug = item.slug.trim().toLowerCase();

          if (uniqueSlugs.has(normalizedSlug)) return false;

          uniqueSlugs.add(normalizedSlug);
          return true;
        })
        .map((item: any) => ({
          slug: item.slug.trim(),
          title: item.title || "Untitled",
          category: item.cat_name || "Uncategorized",
          excerpt:
            item.small_description?.replace(/<[^>]*>/g, "") || "",
          image: item.thumbimage || "/placeholder.jpg",
        }));

      setBlogs(mappedBlogs);

   
      /* ===== EXTENSION KEY ===== */
      console.log("EXT KEY RESPONSE:", keyRes);
    } catch (err: any) {
      setError(err.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  fetchAll();
}, []);


const categories = Array.from(
  new Set((blogs ?? []).map((blog) => blog.category))
).sort();


  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

const filteredBlogs =
  selectedCategories.length === 0
    ? (blogs ?? [])
    : (blogs ?? []).filter((blog) =>
        selectedCategories.includes(blog.category)
      );

if (loading || blogs === null) {
  return (
    <p>not found</p>
  );
}



  if (error) {
    return (
      <main className="bg-gray-50 min-h-screen flex items-center justify-center">
        <p className="text-red-500">Error: {error}</p>
      </main>
    );
  }

  return (
 
  <main className=" bg-white min-h-screen">

   {/* HERO */}
<section className="relative h-[400px] md:h-[420px]">

  {/* Background Image */}
  <img
    src="https://irarealty.in/assets/Blogs-Background-Image.jpeg"
    className="absolute inset-0 w-full h-full object-cover"
    alt="Blogs Background"
  />



  {/* Content Box */}
  <div className="
    absolute
    top-1/2 left-1/2
    -translate-x-1/2 -translate-y-1/2

    md:top-[120px]
    md:left-[160px]
    md:translate-x-0
    md:translate-y-0

    w-[90%]
    sm:w-[70%]
    md:w-[630px]

    bg-[#5a5a5a]/90
    backdrop-blur-md
    text-white

    px-6 py-6
    md:px-12 md:py-10

    rounded-xl
    shadow-xl
  ">
   <h1 className="text-lg md:text-[20px] font-serif mb-5 tracking-wide">BLOGS</h1>

    <p className="
      text-[14px]
      md:text-[16px]
      leading-relaxed
      max-w-full
    ">
      CURATED ARTICLES OF OUR THOUGHTS AND EXPERIENCES ON REAL ESTATE AND MORE
    </p>
  </div>

</section>

 
      {/* CONTENT */}
      <div className="max-w-7xl mx-auto px-4 py-15 grid lg:grid-cols-3 gap-8">
        {/* MOBILE SIDEBAR */}
        <div className="md:hidden">
          <button
            onClick={() => setOpen(!open)}
            className="w-full flex items-center justify-between bg-[rgba(243,129,92,0.2)] px-6 py-4 text-ms font-semibold rounded-lg"
          >
            <span>Categories</span>
            <Funnel
              className={`w-5 h-5 text-indigo-900 transition-transform duration-300 ${
                open ? "rotate-180" : ""
              }`}
            />
          </button>
          {open && (
            <div className="px-6 pb-6 bg-[rgba(243,129,92,0.2)] space-y-5">
              {categories.map((category) => (
                <label key={category} className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(category)}
                    onChange={() => toggleCategory(category)}
                    className="w-4 h-4 accent-indigo-800"
                  />
                  <span className="text-gray-700 text-base text-[14px]">{category}</span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* DESKTOP SIDEBAR */}
        <div className="hidden md:block bg-[rgba(243,129,92,0.2)] p-10 rounded-2xl h-[55vh]">
          <h2 className="text-2xl font-semibold mb-8">Categories</h2>
          <div className="space-y-5">
            {categories.map((category) => (
              <label key={category} className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(category)}
                  onChange={() => toggleCategory(category)}
                  className="w-4 h-4 accent-indigo-800"
                />
                <span className="text-gray-700">{category}</span>
              </label>
            ))}
          </div>
        </div>


       {/* BLOG GRID */}
<div className="lg:col-span-2 columns-1 md:columns-2 gap-8 space-y-12 ">

 
{filteredBlogs.map((blog) => (

      <div
        key={blog.slug}
        className="break-inside-avoid bg-white rounded-2xl shadow-sm hover:shadow-xl transition duration-300 overflow-hidden"
      >
        <div className="h-[240px] overflow-hidden">
          <img
            src={blog.image}
            alt={blog.title}
            className="w-full h-full object-cover hover:scale-105 transition duration-500"
          />
        </div>

        <div className="p-8 flex flex-col">
          <p className="text-sm text-gray-500 mb-4">
            {blog.category}
          </p>

          <h3 className="text-[18px] font-medium text-indigo-900 leading-8 mb-5">
            {blog.title}
          </h3>

          {blog.excerpt && (
            <p className="text-black/30 text-base text-[16px] leading-8 mb-8">
              {blog.excerpt}
            </p>
          )}

         <div className="flex items-center justify-between ">
  {/* LEFT */}
  <span className="text-sm font-medium text-indigo-800 pb-14 ">
    By
  </span>

  {/* RIGHT */}
  <Link
    href={`/blogs/${blog.slug}`}
    className="text-sm font-medium text-indigo-800 hover:underline pt-14"
  >
    Read More →
  </Link>
</div>

        </div>
      </div>
    ))

  }
</div>

      </div>
    </main>
  );
}