"use client";

import { useParams } from "next/navigation";
import { blogs } from "../page";

export default function BlogDetail() {
  const params = useParams();
  const slug = params?.slug as string;

  const blog = blogs.find(
    (b) => b.slug.trim() === slug
  );

  if (!blog) {
    return <div className="p-10">Blog not found</div>;
  }

  return (
    <div className="bg-white min-h-screen">
      {blog.content}
    </div>
  );
}
