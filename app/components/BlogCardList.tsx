import BlogCard, { BlogCardProps } from "./BlogCard";

export interface BlogCardListProps {
  posts: BlogCardProps[];
}

export default function BlogCardList({ posts }: BlogCardListProps) {
  if (posts.length === 0) {
    return <p className="py-12 text-center text-muted">No blog posts yet — be the first to share one!</p>;
  }

  return (
    <ul className="grid list-none gap-6 md:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <li key={post.slug}>
          <BlogCard {...post} />
        </li>
      ))}
    </ul>
  );
}
