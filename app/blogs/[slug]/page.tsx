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
import TwistRibbons from "@/app/components/TwistRibbons";
import JsonLd from "@/app/components/JsonLd";
import { SITE_NAME, SITE_URL } from "@/app/data/site-config";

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
    authors: [{ name: post.author }],
    keywords: post.tags,
    alternates: { canonical: `/blogs/${slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `${SITE_URL}/blogs/${slug}`,
      siteName: SITE_NAME,
      images: post.coverImage
        ? [{ url: post.coverImage, alt: post.title }]
        : undefined,
      locale: "en_US",
      type: "article",
      publishedTime: new Date(post.date).toISOString(),
      authors: [post.author],
      tags: post.tags,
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

  const pageUrl = `${SITE_URL}/blogs/${slug}`;
  const postLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${pageUrl}#post`,
        headline: post.title,
        description: post.excerpt,
        datePublished: new Date(post.date).toISOString().slice(0, 10),
        author: { "@type": "Person", name: post.author },
        publisher: { "@id": `${SITE_URL}/#organization` },
        mainEntityOfPage: pageUrl,
        keywords: post.tags.join(", "),
        wordCount: post.content.trim().split(/\s+/).filter(Boolean).length,
        ...(post.coverImage ? { image: [`${SITE_URL}${post.coverImage}`] } : {}),
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blogs` },
          { "@type": "ListItem", position: 3, name: post.title, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <article>
      <JsonLd data={postLd} />
      <header className="hero-wash relative overflow-hidden border-b border-line">
        <TwistRibbons variant="page" animate={false} className="rays-mask" />
        <div className="relative z-10 mx-auto max-w-[1280px] px-6 pb-14 pt-16">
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
          <h1 className="mt-4 max-w-4xl text-[clamp(34px,4.6vw,56px)] text-balance">{post.title}</h1>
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

      <div className="mx-auto max-w-[1280px] px-6 py-12">
        {post.coverImage && (
          <div className="relative mb-10 aspect-[16/9] overflow-hidden rounded-panel shadow-2">
            <Image src={post.coverImage} alt="" fill priority sizes="768px" className="object-cover" />
          </div>
        )}

        <div className="prose prose-lg max-w-[960px] prose-headings:font-medium prose-headings:tracking-tight prose-headings:text-ink prose-p:text-slate prose-li:text-slate prose-strong:text-ink prose-a:text-brand-dark prose-a:underline-offset-4 prose-code:rounded-md prose-code:bg-tint prose-code:px-1.5 prose-code:py-0.5 prose-code:font-medium prose-code:text-ink prose-code:before:content-none prose-code:after:content-none prose-pre:rounded-card prose-pre:bg-ink prose-pre:shadow-2 prose-img:rounded-card [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_pre_code]:font-normal [&_pre_code]:!text-[#e6edf5]">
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
