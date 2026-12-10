import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft } from "lucide-react";
import { AuthorAvatar } from "@/app/components/BlogCard";
import { getAllBlogPosts, getBlogPost } from "@/app/utils/blogs";
import CodeBlock from "@/app/components/CodeBlock";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    return {
      title: "Post Not Found",
      description: "The requested blog post could not be found.",
    };
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `https://sitecore-sofia.vercel.app/blogs/${slug}`,
      siteName: "Sitecore Sofia User Group",
      images: post.coverImage
        ? [{ url: post.coverImage, width: 1200, height: 630, alt: post.title }]
        : undefined,
      locale: "en_US",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: post.coverImage ? [post.coverImage] : undefined,
    },
  };
}

export async function generateStaticParams() {
  return getAllBlogPosts().map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <article>
      <header className="phead relative overflow-hidden border-b border-line">
        <div className="mx-auto max-w-3xl px-6 pb-12 pt-16">
          <nav aria-label="Breadcrumb" className="font-mono text-[13px] font-medium text-muted">
            <ol className="flex flex-wrap gap-x-2">
              <li className="flex gap-2">
                <Link href="/" className="hover:text-ink">Home</Link>
                <span aria-hidden="true">/</span>
              </li>
              <li className="flex gap-2">
                <Link href="/blogs" className="hover:text-ink">Blog</Link>
                <span aria-hidden="true">/</span>
              </li>
              <li aria-current="page">Post</li>
            </ol>
          </nav>
          <h1 className="mt-4 text-[clamp(34px,4.6vw,52px)] text-balance">{post.title}</h1>
          <div className="mt-6 flex items-center gap-3">
            <AuthorAvatar name={post.author} size={40} />
            <div>
              <p className="text-[15px] font-medium text-ink">{post.author}</p>
              <p className="font-mono text-[13px] text-muted">
                {post.date} · {post.readTimeMinutes} min read
              </p>
            </div>
          </div>
          {post.tags.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <li key={tag} className="rounded-full border border-line bg-white px-3 py-1.5 text-xs font-medium text-ink">
                  {tag}
                </li>
              ))}
            </ul>
          )}
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-6 py-12">
        {post.coverImage && (
          <div className="relative mb-10 aspect-[16/9] overflow-hidden rounded-panel shadow-2">
            <Image src={post.coverImage} alt="" fill priority sizes="768px" className="object-cover" />
          </div>
        )}

        <div className="prose prose-lg max-w-none prose-headings:font-medium prose-headings:tracking-tight prose-headings:text-ink prose-p:text-slate prose-li:text-slate prose-strong:text-ink prose-a:text-brand-dark prose-a:underline-offset-4 prose-code:text-ink prose-pre:rounded-card prose-pre:bg-ink prose-img:rounded-card">
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={{ pre: CodeBlock }}>
            {post.content}
          </ReactMarkdown>
        </div>

        <Link
          href="/blogs"
          className="mt-12 inline-flex items-center gap-1.5 text-[15px] font-medium text-ink hover:text-brand-dark"
        >
          <ArrowLeft size={16} aria-hidden="true" /> Back to all posts
        </Link>
      </div>
    </article>
  );
}
