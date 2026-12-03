import Header from "@/components/Header";
import Footer from "@/components/sections/Footer";
import SEOHead from "@/components/landing/SEOHead";
import { ANALYTICS_DOMAIN, PRIVACY_MAX_AGE_DAYS, usePrivacyPreferences } from "@/lib/privacy-preferences";

const PrivacyPolicy = () => {
  const { openSettings } = usePrivacyPreferences();
  const headingStyle = "font-heading text-lg font-semibold text-ink";
  const linkStyle = "font-semibold text-ink underline underline-offset-2";

  return (
    <div className="min-h-screen bg-white">
      <SEOHead
        title="Политика за поверителност | Automation Aid"
        description="Как Automation Aid обработва данните от сайта и как да управлявате настройките си за поверителност."
        canonical="https://automationaid.eu/privacy-policy"
      />
      <Header />
      <main className="container pb-20 pt-28 lg:pt-32">
        <article className="max-w-3xl space-y-9 font-plex leading-relaxed text-ink/85">
          <header>
            <h1 className="font-heading text-2xl font-semibold leading-tight text-ink sm:text-4xl">Политика за поверителност</h1>
            <p className="mt-3 text-sm text-ink/70">Обновена на <time dateTime="2026-12-03">3 декември 2026 г.</time></p>
            <p className="mt-4">
              Automation Aid, гр. Разлог, България, управлява automationaid.eu. За въпроси относно личните ви данни ни пишете на{" "}
              <a className={linkStyle} href="mailto:support@automationaid.eu">support@automationaid.eu</a>.
            </p>
          </header>

          <section aria-labelledby="privacy-enquiries" className="space-y-3">
            <h2 id="privacy-enquiries" className={headingStyle}>Запитвания</h2>
            <p>
              Когато изпратите запитване през контактната форма или въпросника за проект, обработваме предоставените от вас име, имейл и/или телефон, съобщение и информация за проекта. Използваме ги, за да ви отговорим и при поискване да подготвим предложение. Основанието е предприемане на стъпки преди евентуален договор по ваше искане (чл. 6, пар. 1, б. „б“ от ОРЗД) или законният ни интерес да отговаряме на общи запитвания (б. „е“).
            </p>
            <p>
              За да ви отговорим, са необходими съобщение и поне един начин за връзка. Запитванията се доставят до екипа чрез Resend и се обработват чрез доставчиците на хостинг и електронна поща. Пазим кореспонденцията, докато е необходима за отговор и последващи действия по запитването, или по-дълго, когато закон или защита на правни претенции го изисква.
            </p>
            <p>
              При доставката на запитвания Resend може да обработва данни в САЩ. Споразумението на доставчика за обработване на данни предвижда стандартните договорни клаузи на ЕС за приложимите трансфери. Вижте <a className={linkStyle} href="https://resend.com/legal/dpa">споразумението на Resend</a>.
            </p>
          </section>

          <section aria-labelledby="privacy-security" className="space-y-3">
            <h2 id="privacy-security" className={headingStyle}>Работа и сигурност на сайта</h2>
            <p>
              Сървърът получава технически данни от браузъра ви, включително IP адрес, заявен адрес и час на заявката. Тези данни се използват за предоставяне на страниците, диагностика и защита от злоупотреби въз основа на законния ни интерес (чл. 6, пар. 1, б. „е“ от ОРЗД). Техническите записи се пазят според нуждите за диагностика и сигурност.
            </p>
          </section>

          <section id="privacy-settings" aria-labelledby="privacy-settings-title" className="space-y-3">
            <h2 id="privacy-settings-title" className={headingStyle}>Бисквитки и настройки за поверителност</h2>
            <p>
              Записваме избора ви и датата му в локалното хранилище на този браузър под ключ <code className="break-all text-sm">automationaid:privacy:v1</code>. Изборът е валиден {PRIVACY_MAX_AGE_DAYS} дни. След това ще ви попитаме отново. Можете да изтриете записа и чрез настройките на браузъра.
            </p>
            {ANALYTICS_DOMAIN && (
              <div className="space-y-2">
                <h3 className="font-semibold text-ink">Статистика на сайта</h3>
                <p>
                  С ваше съгласие използваме Plausible Analytics, за да броим посещенията на страниците. Изпращаме адреса на страницата без параметри и фрагменти и домейна на препращащата страница, когато са налични. Plausible обработва IP адреса и информацията за браузъра, за да отчете приблизително местоположение, устройство и уникални посещения. Според доставчика суровите IP адреси и идентификаторите на браузъра не се пазят, а дневният ключ за броене се сменя на всеки 24 часа. За тази статистика не се поставят аналитични бисквитки. Вижте <a className={linkStyle} href="https://plausible.io/data-policy">политиката на Plausible за данните</a>.
                </p>
              </div>
            )}
            <div className="space-y-2">
              <h3 className="font-semibold text-ink">Вградено демо на магазина</h3>
              <p>
                За да покажем магазина в самата страница, с ваше съгласие зареждаме demo.automationaid.eu. Браузърът се свързва с демо сайта, който може да използва бисквитки и локално хранилище за езика и функциите на магазина. В демото има и настройки за Google Analytics, чието действие зависи от конфигурацията на демото. Директната връзка „Отвори демото“ отваря отделен сайт със собствено хранилище.
              </p>
            </div>
            <p>
              Основанието за допълнителните функции е вашето съгласие (чл. 6, пар. 1, б. „а“ от ОРЗД, когато се обработват лични данни). Отказът не ограничава достъпа до сайта и запитванията. Можете да оттеглите съгласието си по всяко време от настройките тук или в долната част на сайта. Оттеглянето важи занапред. За да изтриете данни, вече записани от демото, използвайте настройките на браузъра за demo.automationaid.eu.
            </p>
            <button
              type="button"
              onClick={openSettings}
              className="min-h-11 rounded-sm border border-ink/35 px-4 py-2 text-sm font-semibold text-ink hover:bg-bone focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              Промени настройките за поверителност
            </button>
          </section>

          <section aria-labelledby="privacy-rights" className="space-y-3">
            <h2 id="privacy-rights" className={headingStyle}>Вашите права</h2>
            <p>
              Според приложимите условия можете да поискате достъп, коригиране, изтриване, ограничаване на обработването и преносимост на данните си. Можете да възразите срещу обработване на основание законен интерес и да оттеглите дадено съгласие. За да упражните правата си, пишете на <a className={linkStyle} href="mailto:support@automationaid.eu">support@automationaid.eu</a>.
            </p>
            <p>Можете също да подадете жалба до <a className={linkStyle} href="https://cpdp.bg/">Комисията за защита на личните данни</a>.</p>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
