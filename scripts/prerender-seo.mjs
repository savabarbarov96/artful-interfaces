import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const distDir = join(__dirname, "..", "dist");
const ORIGIN = "https://automationaid.eu";
const DEFAULT_SOCIAL_IMAGE = "/og-home.webp";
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
    title: "Онлайн магазин | Automation Aid — eCommerce с демо",
    description:
      "Изработка на онлайн магазин с модерен дизайн, мобилна версия, checkout, Speedy и Еконт интеграции. Вижте live демо на demo.automationaid.eu.",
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
      "Политика за поверителност на Automation Aid — как обработваме и защитаваме вашите лични данни.",
    ogImage: "/og-privacy-policy.webp",
  },
];

const esc = (value) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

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

for (const route of routes) {
  const url = `${ORIGIN}${route.path}`;
  const socialImageUrl = `${ORIGIN}${route.ogImage || DEFAULT_SOCIAL_IMAGE}`;
  let html = route.path === "/" ? shell : shell.replace(verificationTag, "");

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
      `<meta property="og:image:alt" content="${DEFAULT_SOCIAL_ALT}" />`,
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
      `<meta name="twitter:image:alt" content="${DEFAULT_SOCIAL_ALT}" />`,
    ],
  ];

  for (const [matcher, tag] of tags) {
    html = upsertTag(html, matcher, tag);
  }

  writeFileSync(join(distDir, route.output), markManagedTags(html), "utf8");
  console.log(`Prerendered ${route.output}`);
}


const notFoundHtml = shell
  .replace(verificationTag, "")
  .replace(/<title>[^<]*<\/title>/, "<title>Страницата не е намерена | Automation Aid</title>")
  .replace(/<meta name="robots" content="[^"]*"\s*\/>/, '<meta name="robots" content="noindex, follow" />')
  .replace(/^[ \t]*<link rel="canonical"[^>]*>\r?\n/m, "");
writeFileSync(join(distDir, "404.html"), markManagedTags(notFoundHtml), "utf8");
