import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import type blogData from "./blog-data.json";

export type BlogPost = (typeof blogData.posts)[number];

export const BlogCover = ({ post, priority = false }: { post: BlogPost; priority?: boolean }) => (
  <img
    src={post.image}
    alt={post.imageAlt}
    width={1200}
    height={630}
    className="block h-auto w-full"
    loading={priority ? "eager" : "lazy"}
    fetchPriority={priority ? "high" : undefined}
    decoding="async"
  />
);

const BlogPostCard = ({ post }: { post: BlogPost }) => (
  <Link
    to={`/blog/${post.slug}`}
    className="group flex h-full flex-col overflow-hidden rounded-sm border border-ink/15 bg-white transition-colors hover:border-ink/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
  >
    <BlogCover post={post} />
    <div className="flex flex-1 items-start gap-4 p-5 md:p-6">
      <div>
        <p className="aa-label mb-3 text-ink/65">{post.category}</p>
        <h2 className="aa-display text-lg leading-snug text-ink group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
          {post.title}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-ink/75">{post.description}</p>
      </div>
      <ArrowUpRight aria-hidden="true" className="h-5 w-5 shrink-0 text-ink/65" />
    </div>
  </Link>
);

export default BlogPostCard;
