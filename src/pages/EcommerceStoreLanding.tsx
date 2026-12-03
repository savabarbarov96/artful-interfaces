import { Link } from "react-router-dom";
import { usePrivacyPreferences } from "@/lib/privacy-preferences";
import Header from "@/components/Header";
import Footer from "@/components/sections/Footer";
import Contact from "@/components/sections/Contact";
import Proposition from "@/components/sections/Proposition";
import SEOHead from "@/components/landing/SEOHead";
import LandingHero from "@/components/landing/LandingHero";
import ProcessSteps from "@/components/landing/ProcessSteps";
import LandingCTA from "@/components/landing/LandingCTA";
import Testimonials from "@/components/sections/Testimonials";
import Pricing from "@/components/sections/Pricing";
import FAQSection, { type FAQItem } from "@/components/landing/FAQSection";
import RelatedServices from "@/components/landing/RelatedServices";
import {
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Monitor,
  Brain,
  Building2,
  Rocket,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const demoUrl = "https://demo.automationaid.eu";

const featureShowcase = [
  {
    title: "Продуктов каталог за вашия асортимент",
    description:
      "Клиентите разглеждат продуктите от магазина ви, проверяват цена и наличност и избират вариант като размер или цвят.",
    image: "/clients/hero_section_website.png",
    alt: "Начална страница на примерен онлайн магазин",
    points: [
      "Категории и филтри за намиране на продукти",
      "Продуктови страници със снимки, описания и варианти",
      "Количка, удобна и за поръчки от телефон",
    ],
  },
  {
    title: "Доставка и плащане при поръчка",
    description:
      "Уточняваме как ще изпращате поръчките и как ще приемате плащания. Можем да настроим Еконт или Speedy и вземане на място, ако предлагате тази възможност.",
    image: "/clients/Integrations.png",
    alt: "Примерни настройки за доставка в онлайн магазин",
    points: [
      "Доставка до офис или адрес според настройките на куриера",
      "Цена на доставка при поръчка според интеграцията",
      "Наложен платеж, банков превод или онлайн плащане с карта",
    ],
  },
  {
    title: "Управление на продукти и поръчки",
    description:
      "Екипът ви редактира продукти, цени и наличности през административния панел и вижда кои онлайн поръчки са за обработка.",
    image: "/clients/smart_shopping_cart_options.png",
    alt: "Примерен изглед на количка в онлайн магазин",
    points: [
      "Самостоятелно добавяне и редактиране на артикули",
      "Списък с поръчки за обработка",
      "Актуализиране на наличности в онлайн магазина",
      "Преглед на продажбите и средната стойност на поръчка",
    ],
  },
];

const ecommerceFaqs: FAQItem[] = [
  {
    question: "Трябва ли да кача всички продукти още при старта?",
    answer:
      "Можете да започнете с избрани категории или най-търсените артикули, които държите в наличност и можете да изпращате. Подгответе снимки, цени, описания и варианти като размер или цвят. Можете да добавяте продукти през административния панел и след пускането.",
  },
  {
    question: "Как да управлявам наличността във физическия и онлайн магазина?",
    answer:
      "При обща наличност уточняваме кой и кога ще я обновява. Ако вече използвате касов или складов софтуер, посочете коя система ползвате. Ще проверим какви възможности има за свързване според конкретния софтуер.",
  },
  {
    question: "Мога ли да изпращам с Еконт или Speedy и да предлагам вземане на място?",
    answer:
      "Да. Уточняваме с кой куриер работите, къде доставяте и как да се изчислява цената при поръчка. При вземане от магазина определяме как клиентът ще разбира кога поръчката е готова.",
  },
  {
    question: "Какви плащания могат да избират клиентите?",
    answer:
      "Можем да настроим наложен платеж, банков превод и онлайн плащане с карта чрез Stripe или друг подходящ доставчик. Изборът зависи от начина, по който приемате плащания и изпращате поръчки.",
  },
  {
    question: "Кой план включва онлайн магазин и от какво зависи срокът?",
    answer:
      "Онлайн магазинът е част от плана „Бизнес уебсайт“. Срокът зависи от готовността на продуктовия каталог, начина на обновяване на наличностите и избраните интеграции за плащане и доставка.",
  },
];

const EcommerceStoreLanding = () => {
  const { choices, openSettings } = usePrivacyPreferences();
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "Изработка на онлайн магазин",
        provider: { "@id": "https://automationaid.eu/#organization" },
        serviceType: "Изработка на онлайн магазин",
        areaServed: "BG",
        url: "https://automationaid.eu/ecommerce-store",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Начало",
            item: "https://automationaid.eu/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Онлайн магазин",
            item: "https://automationaid.eu/ecommerce-store",
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: ecommerceFaqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Изработка на онлайн магазин | Automation Aid"
        description="Имате физически магазин? Изграждаме онлайн магазин с продуктов каталог, плащания и доставка с Еконт или Speedy. Разгледайте работещо демо."
        canonical="https://automationaid.eu/ecommerce-store"
        ogImage="/og-ecommerce-store.webp"
        structuredData={structuredData}
      />

      <Header />

      <main>
        <LandingHero
          eyebrow="За търговци"
          title={
            <>
              Изработка на <span className="text-signal">онлайн магазин</span>
            </>
          }
          subtitle="Имате физически магазин? Изграждаме онлайн магазин за вашите продукти с каталог, поръчки от телефон, плащане и доставка с Еконт или Speedy."
          ctaText="Заяви проекта сега"
          ctaOpensWizard
          secondaryCta={{ text: "Разгледайте демото", href: "#demo" }}
          technologies={[
            "React",
            "TypeScript",
            "Supabase",
            "PostgreSQL",
            "TailwindCSS",
            "Payments API",
            "Speedy API",
            "Econt API",
          ]}
        />

        <section id="demo" className="section-padding scroll-mt-24 relative overflow-hidden bg-[hsl(220,30%,99%)]">
          <div className="absolute inset-0 bg-geometric-grid opacity-25" />
          <div className="container relative z-10">
            <div className="max-w-4xl mx-auto text-center mb-12">
              <h2 className="text-display-lg text-foreground font-display mb-5">
                Демо на онлайн магазина
              </h2>
              <p className="text-foreground text-xl md:text-2xl font-display font-medium italic">
                Разгледайте каталога, отворете продукт и го добавете в количката. Ще видите как клиентите преминават през стъпките за поръчка.
              </p>
            </div>

            <div className="max-w-5xl mx-auto rounded-2xl border border-border bg-white p-4 md:p-6 shadow-lg">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 border border-primary/20">
                  <ExternalLink className="w-4 h-4 text-primary" />
                  <span className="font-body text-sm text-primary font-medium">
                    demo.automationaid.eu
                  </span>
                </div>
                <Button className="bg-blue-gradient text-white hover:shadow-blue" asChild>
                  <a href={demoUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2">
                    Отвори демото
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </Button>
              </div>

              {choices.demo ? (
                <>
                  <div className="rounded-xl overflow-hidden border border-border">
                    <iframe
                      src={demoUrl}
                      title="Демо на онлайн магазина на Automation Aid"
                      className="w-full h-[560px] bg-white"
                      loading="lazy"
                      referrerPolicy="strict-origin-when-cross-origin"
                    />
                  </div>
                  <p className="text-sm text-muted-foreground mt-4 font-body">
                    Ако браузърът блокира визуализацията, използвайте бутона „Отвори демото“.
                  </p>
                </>
              ) : (
                <div className="rounded-xl border border-border bg-bone p-5 text-ink">
                  <p className="mb-3 text-sm">Разрешете „Вградено демо на магазина“ в настройките за поверителност, за да го видите тук.</p>
                  <Button type="button" variant="outline" onClick={openSettings}>Настройки за поверителност</Button>
                </div>
              )}
            </div>
          </div>
        </section>

        <Proposition />

        <section id="features" className="section-padding relative overflow-hidden bg-[hsl(220,30%,98%)]">
          <div className="absolute inset-0 bg-mesh opacity-40" />
          <div className="container relative z-10 space-y-8">
            <div className="max-w-2xl">
              <h2 className="text-display-lg text-foreground font-display">
                Какво включва <span className="text-accent-italic">онлайн магазинът</span>
              </h2>
            </div>

            <div className="grid gap-7">
              {featureShowcase.map((item) => (
                <article
                  key={item.title}
                  className="grid lg:grid-cols-2 gap-8 bg-white rounded-2xl border border-border p-6 md:p-8 shadow-sm"
                >
                  <div className="order-2 lg:order-1">
                    <h3 className="text-2xl md:text-3xl font-display text-foreground mb-4">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground text-lg leading-relaxed font-body mb-6">
                      {item.description}
                    </p>
                    <ul className="space-y-3">
                      {item.points.map((point) => (
                        <li key={point} className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                          <span className="font-body text-foreground">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="order-1 lg:order-2">
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="w-full h-full max-h-[360px] object-cover rounded-xl border border-border"
                      loading="lazy"
                    />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <ProcessSteps
          eyebrow="Как работим"
          title={
            <>
              От физически магазин до <span className="text-accent-italic">първите онлайн поръчки</span>
            </>
          }
          steps={[
            {
              number: "01",
              title: "Избираме с кои продукти да стартирате",
              description:
                "Уточняваме кои артикули ще продавате онлайн и какви снимки, цени, описания и варианти вече имате.",
            },
            {
              number: "02",
              title: "Уточняваме наличностите и доставките",
              description:
                "Планираме кой обновява наличностите, как клиентите плащат и как екипът ви изпраща или предава поръчките.",
            },
            {
              number: "03",
              title: "Изграждаме магазина и тестваме поръчките",
              description:
                "Подготвяме каталога, свързваме избраните плащания и куриерски услуги и проверяваме поръчка от телефон до обработката ѝ в панела.",
            },
            {
              number: "04",
              title: "Пускаме магазина",
              description:
                "Показваме на екипа ви как да редактира продукти и да обработва поръчки. Настройваме SEO основите за страниците на магазина.",
            },
          ]}
        />

        <Pricing />

        <Testimonials />

        <FAQSection title="Въпроси преди да започнете онлайн продажби" faqs={ecommerceFaqs} />

        <section className="section-padding bg-white" aria-labelledby="retail-guides">
          <div className="container max-w-3xl">
            <h2 id="retail-guides" className="text-display-lg text-foreground font-display mb-4">
              Как да подготвите стоката за онлайн продажби
            </h2>
            <p className="text-muted-foreground font-body leading-relaxed">
              Ако продавате от една и съща наличност на място и онлайн, планирайте как екипът ви ще отписва стоката и ще обработва пратките.
            </p>
            <ul className="mt-5 space-y-3">
              <li>
                <Link to="/blog/skladov-softuer" className="font-semibold text-machine-deep underline underline-offset-4">
                  Как да изберете складов софтуер
                </Link>
              </li>
              <li>
                <Link to="/blog/kurieri-i-skladova-nalichnost" className="font-semibold text-machine-deep underline underline-offset-4">
                  Как да организирате куриерите и наличностите
                </Link>
              </li>
            </ul>
          </div>
        </section>

        <RelatedServices
          services={[
            {
              title: "Изработка на уебсайт",
              description:
                "Професионален уебсайт с месечен абонамент. Дизайн, разработка, хостинг и SEO.",
              href: "/website",
              icon: Monitor,
            },
            {
              title: "AI интеграция",
              description:
                "AI чатботове за обслужване на клиенти и автоматизация на поръчки.",
              href: "/ai-integration",
              icon: Brain,
            },
            {
              title: "Софтуер за настаняване",
              description:
                "Платформа за къщи за гости и хотели с Airbnb и Booking.com синхронизация.",
              href: "/housing-software",
              icon: Building2,
            },
            {
              title: "Стартиране на онлайн бизнес",
              description:
                "Тепърва стартирате бизнес от нулата? Сайт, AI агент и автоматизации в един абонамент.",
              href: "/launch-your-business",
              icon: Rocket,
            },
            {
              title: "Съответствие и сигурност",
              description:
                "Готовност за NIS2, ISO 27001 и GDPR — техническите мерки и документацията за одит.",
              href: "/compliance",
              icon: ShieldCheck,
            },
          ]}
        />

        <LandingCTA
          title="Да подготвим вашия онлайн магазин"
          subtitle="Разкажете ни какво продавате, как следите наличностите и как искате да доставяте поръчките."
          ctaText="Заяви проекта сега"
          ctaOpensWizard
        />

        <Contact />
      </main>

      <Footer />
    </div>
  );
};

export default EcommerceStoreLanding;
