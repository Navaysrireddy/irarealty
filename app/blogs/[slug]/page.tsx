"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

type BlogItem = {
  blog_id: number;
  slug: string;
  title: string;
};

export default function BlogDetail() {
  const { slug } = useParams();

  const [blog, setBlog] = useState<any>(null);
  const [blogList, setBlogList] = useState<BlogItem[]>([]);

  const [banner, setBanner] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;

    const fetchAllData = async () => {
      try {
        setLoading(true);

        // 🔹 Fetch Blog Detail
        const blogRes = await fetch(
          `https://irarealty.in/cms/api/getBlogDetail/${slug}`
        );
        const blogData = await blogRes.json();

        const detail = blogData?.result;
        setBlog(detail);
        setBanner(blogData?.banner?.img_url || "");

        // Decode HTML
        const textarea = document.createElement("textarea");
        textarea.innerHTML = detail?.body || "";
        textarea.innerHTML = textarea.value;
        let decodedHTML = textarea.value;

        decodedHTML = decodedHTML.replace(/style="[^"]*"/g, "");
        decodedHTML = decodedHTML.replace(/&nbsp;/g, " ");

        // Fix image paths
        decodedHTML = decodedHTML.replace(
          /src=["']([^"']+)["']/g,
          (match, path) => {
            if (path.startsWith("http")) return `src="${path}"`;

            const cleanPath = path.replace(/^\/+/, "");

            if (
              cleanPath.startsWith("assets/") ||
              cleanPath.startsWith("images/")
            ) {
              return `src="https://irarealty.in/${cleanPath}"`;
            }

            return `src="https://irarealty.in/cms/${cleanPath}"`;
          }
        );

        setContent(decodedHTML);

       
        const listRes = await fetch(
          "https://irarealty.in/cms/api/getBlogList"
        );
        const listData = await listRes.json();
        setBlogList(listData || []);

        // 🔹 Fetch Projects
        const projectRes = await fetch(
          "https://irarealty.in/cms/api/getprojectname"
        );
     

      } catch (error) {
        console.error("API ERROR:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, [slug]);

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center ">
        <img
          src="https://irarealty.in/static/media/Loading.ee31ead273f784c48280.gif"
          alt="Loading..."
          className="w-40"
        />
      </main>
    );
  }

  if (!blog) {
    return <div className="p-10 text-center">Blog not found</div>;
  }

  return (
    <main className="bg-white min-h-screen">

      {/* ================= HERO ================= */}
      <section className="relative h-[40vh] md:h-[50vh] flex items-center">
        {banner && (
          <img
            src={
              banner.startsWith("http")
                ? banner
                : `https://irarealty.in${banner}`
            }
            alt={blog.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}

        <div className="relative mx-auto w-[90%] md:mx-0 md:ml-[140px] md:w-[45%] bg-black/60 backdrop-blur-lg rounded-2xl px-6 py-6 md:px-10 md:py-8">
          <h1 className="text-white text-[15px] md:text-[18px] font-medium uppercase tracking-wide leading-snug">
            {blog.title}
          </h1>
        </div>
      </section>

      {/* ================= BLOG CONTENT ================= */}
      <section className="bg-white py-16">
        <div className="max-w-5xl mx-auto px-6 md:px-10">
          <div
            className="
              text-[15px]
               md:text-[17px]
              leading-8
              text-[#4a4a4a]
              space-y-6

              [&_h2]:text-[22px]
              [&_h2]:font-semibold
              [&_h2]:uppercase
              [&_h2]:mt-12
              [&_h2]:mb-6

              [&_ul]:list-disc
              [&_ul]:pl-6
              [&_ul]:mb-6

              [&_ol]:list-decimal
              [&_ol]:pl-6
              [&_ol]:mb-6

              [&_li]:mb-2

              [&_img]:w-full
              [&_img]:rounded-md
              [&_img]:my-8

              [&_a]:text-orange-600
            "
            dangerouslySetInnerHTML={{ __html: content }}
          />
        </div>
      </section>



    </main>
  );
}
