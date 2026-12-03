import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import Header from "@/components/Header";
import SEOHead, { SITE_ORIGIN } from "@/components/landing/SEOHead";
import Footer from "@/components/sections/Footer";
import { useProjectWizard } from "@/components/wizard/ProjectWizard";
import NotFound from "@/pages/NotFound";
import blogData from "./blog-data.json";
import { BlogCover, type BlogPost } from "./BlogPostCard";

const dateFormat = new Intl.DateTimeFormat("bg-BG", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const ArticleContent = ({ post }: { post: BlogPost }) => {
  const { openWizard } = useProjectWizard();
  const canonical = `${SITE_ORIGIN}/blog/${post.slug}`;
  const related = post.relatedSlugs.flatMap((slug) => blogData.posts.filter((item) => item.slug === slug));

  return (
    <div className="bg-white font-plex text-ink">
      <SEOHead
        title={`${post.title} | Automation Aid`}
        description={post.description}
        canonical={canonical}
        ogImage={post.image}
        ogImageAlt={post.imageAlt}
        ogType="article"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          articleSection: post.category,
          datePublished: post.datePublished,
          image: `${SITE_ORIGIN}${post.image}`,
          url: canonical,
          mainEntityOfPage: canonical,
          inLanguage: "bg",
          author: { "@type": "Organization", name: "Automation Aid", url: SITE_ORIGIN },
          publisher: { "@type": "Organization", name: "Automation Aid", url: SITE_ORIGIN },
        }}
      />
      <Header />
      <main className="container pb-16 pt-28 sm:pt-36 lg:pb-24">
        <article className="mx-auto max-w-5xl">
          <header className="mb-7 max-w-4xl sm:mb-10">
            <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-ink/75 hover:underline">
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              Всички статии
            </Link>
            <p className="aa-label mb-4 mt-6 text-ink/65">{post.category}</p>
            <h1 className="aa-display text-[clamp(1.75rem,4.3vw,3.25rem)]">{post.title}</h1>
            <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-sm text-ink/70">
              <span>Automation Aid</span>
              <time dateTime={post.datePublished}>{dateFormat.format(new Date(post.datePublished))}</time>
            </div>
          </header>

          <div className="overflow-hidden rounded-sm bg-bone">
            <BlogCover post={post} priority />
          </div>

          <div className="mx-auto max-w-[72ch] pt-8 text-base leading-[1.8] text-ink/85 sm:pt-11 sm:text-lg">
            <div className="space-y-4 font-medium">
              {post.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>

            <nav aria-label="Съдържание на статията" className="my-9 rounded-sm border border-ink/15 p-5 sm:p-6">
              <p className="mb-2 font-semibold text-ink">В тази статия</p>
              <ul className="space-y-1">
                {post.sections.map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`} className="underline decoration-ink/35 underline-offset-4 hover:decoration-ink">
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {post.sections.map((section) => {
              const List = section.ordered ? "ol" : "ul";
              return (
                <section key={section.id} id={section.id} className="mt-9 scroll-mt-24">
                  <h2 className="aa-display mb-4 text-xl leading-snug text-ink sm:text-2xl">{section.heading}</h2>
                  <div className="space-y-4">
                    {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    {section.items && (
                      <List className={`space-y-2 pl-6 ${section.ordered ? "list-decimal" : "list-disc"}`}>
                        {section.items.map((item) => <li key={item}>{item}</li>)}
                      </List>
                    )}
                  </div>
                </section>
              );
            })}

            <section aria-labelledby="blog-services" className="mt-12 border-y border-ink/15 py-7">
              <h2 id="blog-services" className="aa-display text-xl text-ink">Услуги на Automation Aid</h2>
              <ul className="mt-4 space-y-2">
                {post.services.map((service) => (
                  <li key={service.href}>
                    <Link to={service.href} className="underline decoration-ink/35 underline-offset-4 hover:decoration-ink">
                      {service.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={openWizard}
                className="mt-5 inline-flex items-center gap-2 rounded-sm bg-signal px-5 py-3 text-sm font-semibold text-white hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
              >
                Заяви проекта сега
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </button>
            </section>

            <section aria-labelledby="related-blog-posts" className="mt-9">
              <h2 id="related-blog-posts" className="aa-display text-xl text-ink">Свързани статии</h2>
              <ul className="mt-4 space-y-2">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link to={`/blog/${item.slug}`} className="underline decoration-ink/35 underline-offset-4 hover:decoration-ink">
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
};

const BlogArticle = () => {
  const { slug } = useParams();
  const post = blogData.posts.find((item) => item.slug === slug);

  return post ? <ArticleContent post={post} /> : <NotFound />;
};

export default BlogArticle;
