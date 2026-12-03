import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const distDir = join(__dirname, "..", "dist");
const ORIGIN = "https://automationaid.eu";
const DEFAULT_SOCIAL_IMAGE = "/og-home.webp";
const blog = JSON.parse(readFileSync(join(__dirname, "../src/pages/blog/blog-data.json"), "utf8"));
const DEFAULT_SOCIAL_ALT =
  "Automation Aid - уебсайтове, AI интеграции и автоматизация";

const routes = [
  {
    path: "/",
    output: "index.html",
    title:
      "Automation Aid — Изработка на уебсайт, AI интеграции и автоматизация",
    description:
      "Изработка на уебсайт, AI интеграции и автоматизации за българския бизнес. Дизайн, разработка, хостинг, SEO и поддръжка в един прозрачен процес.",
  },
  {
    path: "/about",
    output: "about.html",
    title: "За нас — Екип и история | Automation Aid",
    description:
      "Екип от световни шампиони по софтуерно тестване с опит в ASML и Cisco. Създаваме уебсайтове, AI интеграции и автоматизации за бизнеса.",
    ogImage: "/og-about.webp",
  },
  {
    path: "/website",
    output: "website.html",
    title: "Изработка на уебсайт | Automation Aid",
    description:
      "Професионална изработка на уебсайт с месечен абонамент. Дизайн, разработка, хостинг, SEO и поддръжка. Без начална инвестиция. До 14 дни.",
    ogImage: "/og-website.webp",
  },
  {
    path: "/ai-integration",
    output: "ai-integration.html",
    title: "AI Интеграция за бизнеса | Automation Aid",
    description:
      "Чатботове, автоматизация на процеси, предиктивна аналитика и custom AI модели. Внедряваме ChatGPT, Claude и Gemini решения за вашия бизнес.",
    ogImage: "/og-ai-integration.webp",
  },
  {
    path: "/housing-software",
    output: "housing-software.html",
    title: "Софтуер за настаняване | Automation Aid",
    description:
      "Софтуер за управление на къщи за гости, хотели и ваканционни имоти. Dashboard, галерия, SEO, Airbnb и Booking.com синхронизация. Заявете демо.",
    ogImage: "/og-housing-software.webp",
  },
  {
    path: "/ecommerce-store",
    output: "ecommerce-store.html",
    title: "Изработка на онлайн магазин | Automation Aid",
    description:
      "Имате физически магазин? Изграждаме онлайн магазин с продуктов каталог, плащания и доставка с Еконт или Speedy. Разгледайте работещо демо.",
    ogImage: "/og-ecommerce-store.webp",
  },
  {
    path: "/launch-your-business",
    output: "launch-your-business.html",
    title: "Стартиране на бизнес онлайн | Automation Aid",
    description:
      "Пакет за стартиране на бизнес онлайн: сайт, домейн, имейл, форма за запитвания, базово SEO и ясен процес за първите клиенти.",
  },
  {
    path: "/automation-for-business",
    output: "automation-for-business.html",
    title: "Автоматизация за бизнеса | Automation Aid",
    description:
      "Свързваме форми, CRM, имейл, таблици и вътрешни процеси, за да намалим ръчната работа, забавянията и пропуснатите заявки.",
  },
  {
    path: "/ai-agents",
    output: "ai-agents.html",
    title: "Разработка на AI агенти | Automation Aid",
    description:
      "Изграждаме автономни AI агенти за продажби, поддръжка и операции, свързани с вашите данни и инструменти.",
  },
  {
    path: "/mvp-development",
    output: "mvp-development.html",
    title: "MVP разработка | Automation Aid",
    description:
      "Фокусиран MVP пакет за валидиране на продуктова идея с реален интерфейс, работещи основни функции и ясна пътна карта.",
  },
  {
    path: "/ai-training",
    output: "ai-training.html",
    title: "AI обучение за екипи | Automation Aid",
    description:
      "Практическо AI обучение за екипи: безопасна работа с AI инструменти, промптове, процеси и реални бизнес сценарии.",
  },
  {
    path: "/compliance",
    output: "compliance.html",
    title: "NIS2, ISO 27001 и GDPR готовност | Automation Aid",
    description:
      "Практическа техническа помощ за NIS2, ISO 27001 и GDPR готовност: системи, процеси, документация и автоматизации.",
  },
  {
    path: "/privacy-policy",
    output: "privacy-policy.html",
    title: "Политика за поверителност | Automation Aid",
    description:
      "Как Automation Aid обработва данните от сайта и как да управлявате настройките си за поверителност.",
    ogImage: "/og-privacy-policy.webp",
  },
];

const esc = (value) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const postPath = (slug) => `/blog/${slug}`;
const blogRoutes = [
  {
    path: "/blog",
    output: "blog.html",
    title: blog.title,
    description: blog.description,
    lastmod: blog.posts.map((post) => post.datePublished).sort().at(-1),
    body: `
      <main class="container py-20">
        <h1 class="font-heading text-3xl">${esc(blog.heading)}</h1>
        <p>${esc(blog.description)}</p>
        <ul>${blog.posts.map((post) => `
          <li><a href="${esc(postPath(post.slug))}">${esc(post.title)}</a>
            <p>${esc(post.description)}</p>
          </li>`).join("")}</ul>
      </main>`,
  },
  ...blog.posts.map((post) => ({
    path: postPath(post.slug),
    output: `blog/${post.slug}.html`,
    title: `${post.title} | Automation Aid`,
    description: post.description,
    ogImage: post.image,
    ogImageAlt: post.imageAlt,
    ogType: "article",
    lastmod: post.datePublished,
    body: `
      <main class="container py-20">
        <nav aria-label="Навигация"><a href="/">Начало</a> / <a href="/blog">Блог</a></nav>
        <article class="max-w-3xl">
          <h1 class="font-heading text-3xl">${esc(post.title)}</h1>
          <time datetime="${esc(post.datePublished)}">${esc(post.datePublished)}</time>
          <img src="${esc(post.image)}" alt="${esc(post.imageAlt)}" width="1200" height="630" />
          ${post.intro.map((paragraph) => `<p>${esc(paragraph)}</p>`).join("")}
          ${post.sections.map(({ id, heading, paragraphs, items, ordered }) => {
            const listTag = ordered ? "ol" : "ul";
            return `<section id="${esc(id)}">
              <h2 class="font-heading text-2xl">${esc(heading)}</h2>
              ${paragraphs.map((paragraph) => `<p>${esc(paragraph)}</p>`).join("")}
              ${items?.length ? `<${listTag}>${items.map((item) => `<li>${esc(item)}</li>`).join("")}</${listTag}>` : ""}
            </section>`;
          }).join("")}
        </article>
        <nav aria-label="Свързани страници"><ul>
          ${post.relatedSlugs.map((slug) => {
            const related = blog.posts.find((entry) => entry.slug === slug);
            if (!related) throw new Error(`Unknown related blog post: ${slug}`);
            return `<li><a href="${esc(postPath(slug))}">${esc(related.title)}</a></li>`;
          }).join("")}
          ${post.services.map(({ href, label }) => `<li><a href="${esc(href)}">${esc(label)}</a></li>`).join("")}
        </ul></nav>
      </main>`,
    schema: {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      mainEntityOfPage: `${ORIGIN}${postPath(post.slug)}`,
      url: `${ORIGIN}${postPath(post.slug)}`,
      articleSection: post.category,
      headline: post.title,
      description: post.description,
      image: `${ORIGIN}${post.image}`,
      datePublished: post.datePublished,
      author: { "@type": "Organization", name: "Automation Aid", url: ORIGIN },
      publisher: { "@type": "Organization", name: "Automation Aid", url: ORIGIN },
      inLanguage: "bg",
    },
  })),
];

const upsertTag = (html, matcher, tag) => {
  if (matcher.test(html)) {
    return html.replace(matcher, tag);
  }

  return html.replace("</head>", `    ${tag}\n  </head>`);
};

const shell = readFileSync(join(distDir, "index.html"), "utf8");
const verificationTag = /^[ \t]*<meta name="google-site-verification"[^>]*>\r?\n/m;

function markManagedTags(html) {
  // Helmet takes ownership of the metadata already present in the static page.
  return html.replace(
    /<(?:link rel="canonical"|meta\s+(?:name="(?:description|robots|application-name|apple-mobile-web-app-title|twitter:[^"]+)"|property="og:[^"]+"))[^>]*?\s*\/>/g,
    (tag) => tag.replace(/\s*\/>$/, ' data-rh="true" />'),
  );
}

for (const route of [...routes, ...blogRoutes]) {
  const url = `${ORIGIN}${route.path}`;
  const socialImageUrl = `${ORIGIN}${route.ogImage || DEFAULT_SOCIAL_IMAGE}`;
  let html = route.path === "/" ? shell : shell.replace(verificationTag, "");
  const imageAlt = esc(route.ogImageAlt || DEFAULT_SOCIAL_ALT);

  const tags = [
    [/<title>[\s\S]*?<\/title>/, `<title>${esc(route.title)}</title>`],
    [
      /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta name="description" content="${esc(route.description)}" />`,
    ],
    [
      /<link rel="canonical" href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${url}" />`,
    ],
    [
      /<meta property="og:title" content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${esc(route.title)}" />`,
    ],
    [
      /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta property="og:description" content="${esc(route.description)}" />`,
    ],
    [
      /<meta property="og:url" content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${url}" />`,
    ],
    [
      /<meta property="og:type" content="[^"]*"\s*\/>/,
      `<meta property="og:type" content="${route.ogType || "website"}" />`,
    ],
    [
      /<meta property="og:image" content="[^"]*"\s*\/>/,
      `<meta property="og:image" content="${socialImageUrl}" />`,
    ],
    [
      /<meta property="og:image:secure_url" content="[^"]*"\s*\/>/,
      `<meta property="og:image:secure_url" content="${socialImageUrl}" />`,
    ],
    [
      /<meta property="og:image:type" content="[^"]*"\s*\/>/,
      `<meta property="og:image:type" content="image/webp" />`,
    ],
    [
      /<meta property="og:image:width" content="[^"]*"\s*\/>/,
      `<meta property="og:image:width" content="1200" />`,
    ],
    [
      /<meta property="og:image:height" content="[^"]*"\s*\/>/,
      `<meta property="og:image:height" content="630" />`,
    ],
    [
      /<meta property="og:image:alt" content="[^"]*"\s*\/>/,
      `<meta property="og:image:alt" content="${imageAlt}" />`,
    ],
    [
      /<meta name="twitter:title" content="[^"]*"\s*\/>/,
      `<meta name="twitter:title" content="${esc(route.title)}" />`,
    ],
    [
      /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta name="twitter:description" content="${esc(route.description)}" />`,
    ],
    [
      /<meta name="twitter:image" content="[^"]*"\s*\/>/,
      `<meta name="twitter:image" content="${socialImageUrl}" />`,
    ],
    [
      /<meta name="twitter:image:alt" content="[^"]*"\s*\/>/,
      `<meta name="twitter:image:alt" content="${imageAlt}" />`,
    ],
  ];

  for (const [matcher, tag] of tags) {
    html = upsertTag(html, matcher, tag);
  }

  if (route.body) {
    html = html.replace('<div id="root"></div>', () => `<div id="root">${route.body}</div>`);
  }
  if (route.schema) {
    const json = JSON.stringify(route.schema).replace(/</g, "\\u003c");
    html = html.replace("</head>", () => `<script type="application/ld+json" data-rh="true">${json}</script>\n</head>`);
  }
  const output = join(distDir, route.output);
  mkdirSync(dirname(output), { recursive: true });
  writeFileSync(output, markManagedTags(html), "utf8");
  console.log(`Prerendered ${route.output}`);
}


const notFoundHtml = shell
  .replace(verificationTag, "")
  .replace(/<title>[^<]*<\/title>/, "<title>Страницата не е намерена | Automation Aid</title>")
  .replace(/<meta name="robots" content="[^"]*"\s*\/>/, '<meta name="robots" content="noindex, follow" />')
  .replace(/^[ \t]*<link rel="canonical"[^>]*>\r?\n/m, "");
writeFileSync(join(distDir, "404.html"), markManagedTags(notFoundHtml), "utf8");

const sitemapPath = join(distDir, "sitemap.xml");
const sitemap = readFileSync(sitemapPath, "utf8");
const blogEntries = blogRoutes.map(({ path, lastmod }) =>
  `  <url>\n    <loc>${ORIGIN}${esc(path)}</loc>\n    <lastmod>${esc(lastmod)}</lastmod>\n  </url>`
).join("\n");
writeFileSync(sitemapPath, sitemap.replace("</urlset>", () => `${blogEntries}\n</urlset>`), "utf8");
