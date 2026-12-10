import Image from "next/image";
import Link from "next/link";
import { members } from "@/app/data/community";

export interface BlogCardProps {
  slug: string;
  title: string;
  date: string;
  author: string;
  excerpt: string;
  tags: string[];
  coverImage?: string;
  readTimeMinutes: number;
}

export function AuthorAvatar({ name, size = 32 }: { name: string; size?: number }) {
  const info = members.find((m) => m.name === name);
  return info?.headshot ? (
    <Image
      src={info.headshot}
      alt=""
      width={size}
      height={size}
      className="rounded-full object-cover"
      style={{ width: size, height: size }}
    />
  ) : (
    <span
      aria-hidden="true"
      className="grid place-items-center rounded-full bg-tint font-mono text-xs font-medium text-ink"
      style={{ width: size, height: size }}
    >
      {info?.initials ?? name.slice(0, 2).toUpperCase()}
    </span>
  );
}

export default function BlogCard({
  slug,
  title,
  date,
  author,
  excerpt,
  tags,
  coverImage,
  readTimeMinutes,
}: BlogCardProps) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-panel border border-line bg-white shadow-1 transition-[transform,box-shadow] duration-300 focus-within:outline focus-within:outline-[3px] focus-within:outline-offset-4 focus-within:outline-violet hover:-translate-y-1 hover:shadow-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <div className="relative aspect-[16/9] shrink-0 overflow-hidden bg-navy">
        {coverImage ? (
          <Image
            src={coverImage}
            alt=""
            fill
            sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgb(255_255_255/0.2),transparent_45%),radial-gradient(circle_at_85%_75%,rgb(228_35_37/0.45),transparent_50%)]"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h2 className="text-xl">
          <Link
            href={`/blogs/${slug}`}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {title}
          </Link>
        </h2>
        <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-slate">{excerpt}</p>

        {tags.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-line bg-tint px-3 py-1.5 text-xs font-medium text-ink"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
          <span className="flex items-center gap-2 text-sm text-ink">
            <AuthorAvatar name={author} />
            {author}
          </span>
          <span className="whitespace-nowrap font-mono text-xs text-muted">
            {date} · {readTimeMinutes} min
          </span>
        </div>
      </div>
    </article>
  );
}
