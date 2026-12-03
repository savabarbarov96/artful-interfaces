import Header from "@/components/Header";
import SEOHead, { SITE_ORIGIN } from "@/components/landing/SEOHead";
import Footer from "@/components/sections/Footer";
import BlogPostCard from "./BlogPostCard";
import blogData from "./blog-data.json";

const canonical = `${SITE_ORIGIN}/blog`;

const BlogIndex = () => (
  <div className="bg-white font-plex text-ink">
    <SEOHead
      title={blogData.title}
      description={blogData.description}
      canonical={canonical}
      structuredData={{
        "@context": "https://schema.org",
        "@type": "Blog",
        name: blogData.heading,
        description: blogData.description,
        url: canonical,
        inLanguage: "bg",
        blogPost: blogData.posts.map((post) => ({
          "@type": "BlogPosting",
          headline: post.title,
          url: `${canonical}/${post.slug}`,
        })),
      }}
    />
    <Header />
    <main>
      <section className="border-b border-ink/10 pt-28 sm:pt-36">
        <div className="container pb-10 sm:pb-14">
          <h1 className="aa-display max-w-4xl text-[clamp(1.8rem,4.4vw,3.55rem)]">
            {blogData.heading}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink/75 sm:text-lg">
            {blogData.description}
          </p>
        </div>
      </section>
      <div className="container py-10 md:py-14">
        <ul className="grid gap-5 md:grid-cols-3">
          {blogData.posts.map((post) => (
            <li key={post.slug}>
              <BlogPostCard post={post} />
            </li>
          ))}
        </ul>
      </div>
    </main>
    <Footer />
  </div>
);

export default BlogIndex;
