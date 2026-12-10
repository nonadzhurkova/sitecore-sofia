import { Metadata } from "next";
import BlogCardList from "@/app/components/BlogCardList";
import PageHeader from "@/app/components/PageHeader";
import { getAllBlogPosts } from "@/app/utils/blogs";

export const metadata: Metadata = {
  alternates: { canonical: "/blogs" },
  title: "Blog",
  description: "Write-ups, deep dives, and lessons learned from the Sitecore Sofia community.",
};

export default function BlogsPage() {
  const posts = getAllBlogPosts();

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
        title="Blog"
        description="Write-ups, deep dives, and lessons learned from the community."
      />
      <section className="py-12">
        <div className="mx-auto max-w-[1280px] px-6">
          <BlogCardList
            posts={posts.map((post) => ({
              slug: post.slug,
              title: post.title,
              date: post.date,
              author: post.author,
              excerpt: post.excerpt,
              tags: post.tags,
              coverImage: post.coverImage,
              readTimeMinutes: post.readTimeMinutes,
            }))}
          />
        </div>
      </section>
    </>
  );
}
