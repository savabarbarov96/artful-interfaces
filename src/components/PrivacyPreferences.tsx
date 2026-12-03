import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import Analytics from "./Analytics";
import {
  ANALYTICS_DOMAIN,
  OPTIONAL_OFF,
  PRIVACY_MAX_AGE,
  PRIVACY_STORAGE_KEY,
  PrivacyPreferencesContext,
  readPrivacyDecision,
  type PrivacyChoices,
} from "@/lib/privacy-preferences";

const buttonStyle = "min-h-11 rounded-sm border border-ink/35 px-4 py-2 text-sm font-semibold text-ink hover:bg-bone focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";
const OPTIONAL_ON = { analytics: Boolean(ANALYTICS_DOMAIN), demo: true };

export default function PrivacyPreferencesProvider({ children }: { children: ReactNode }) {
  const [decision, setDecision] = useState(readPrivacyDecision);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [draft, setDraft] = useState(OPTIONAL_OFF);
  const settingsTrigger = useRef<HTMLElement | null>(null);
  const choices = decision ?? OPTIONAL_OFF;

  useEffect(() => {
    const sync = (event: StorageEvent) => {
      if (event.key === PRIVACY_STORAGE_KEY || event.key === null) {
        setDecision(readPrivacyDecision());
      }
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  useEffect(() => {
    if (!decision) return;

    let timeout: ReturnType<typeof setTimeout>;
    const checkExpiry = () => {
      clearTimeout(timeout);
      const remaining = decision.savedAt + PRIVACY_MAX_AGE - Date.now();
      if (remaining <= 0) setDecision(readPrivacyDecision());
      else timeout = setTimeout(checkExpiry, Math.min(remaining, 2_147_483_647));
    };
    checkExpiry();
    window.addEventListener("focus", checkExpiry);
    return () => {
      clearTimeout(timeout);
      window.removeEventListener("focus", checkExpiry);
    };
  }, [decision]);

  const openSettings = () => {
    settingsTrigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setDraft(choices);
    setSettingsOpen(true);
  };

  const save = (next: PrivacyChoices) => {
    const record = {
      analytics: Boolean(ANALYTICS_DOMAIN) && next.analytics,
      demo: next.demo,
      savedAt: Date.now(),
    };
    try {
      localStorage.setItem(PRIVACY_STORAGE_KEY, JSON.stringify(record));
    } catch {
      // The choice still applies on this visit when the browser blocks storage.
    }
    setDecision(record);
    setSettingsOpen(false);
  };

  return (
    <PrivacyPreferencesContext.Provider value={{ choices, openSettings }}>
      <Analytics />
      {children}
      {!decision && (
        <section
          aria-labelledby="privacy-banner-title"
          className="fixed inset-x-3 bottom-3 z-[55] mx-auto max-w-[48rem] rounded-sm border border-ink/20 bg-white p-4 font-plex text-ink shadow-lg sm:bottom-5 sm:p-5"
        >
          <h2 id="privacy-banner-title" className="text-base font-bold">Настройки за поверителност</h2>
          <p className="mb-3 mt-1 text-sm leading-relaxed text-ink/80">
            {ANALYTICS_DOMAIN
              ? "С ваше разрешение измерваме посещенията с Plausible и показваме вграденото демо на магазина."
              : "С ваше разрешение показваме вграденото демо на магазина. То може да използва бисквитки и локално хранилище."}{" "}
            Можете да промените избора си по всяко време. {" "}
            <Link to="/privacy-policy" className="underline underline-offset-2">Политика за поверителност</Link>
          </p>
          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
            <button type="button" className={buttonStyle} onClick={() => save(OPTIONAL_OFF)}>Отказвам</button>
            <button type="button" className={buttonStyle} onClick={() => save(OPTIONAL_ON)}>Разрешавам</button>
            <button type="button" className={`${buttonStyle} col-span-2`} onClick={openSettings}>Настройки</button>
          </div>
        </section>
      )}
      <Dialog.Root open={settingsOpen} onOpenChange={setSettingsOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[90] bg-ink/50" />
          <Dialog.Content
            className="fixed left-1/2 top-1/2 z-[91] max-h-[85dvh] w-[calc(100%-1.5rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-auto rounded-sm border border-ink/25 bg-white p-5 font-plex text-ink shadow-lg sm:p-6"
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              settingsTrigger.current?.focus();
              if (document.activeElement === document.body) {
                document.querySelector<HTMLElement>("[data-privacy-settings]")?.focus();
              }
            }}
          >
            <Dialog.Title className="pr-10 text-lg font-bold">Настройки за поверителност</Dialog.Title>
            <Dialog.Description className="mt-2 text-sm text-ink/80">
              Изберете кои допълнителни функции разрешавате. Сайтът и формите за запитвания са достъпни при всеки избор.
            </Dialog.Description>
            <Dialog.Close asChild>
              <button type="button" aria-label="Затвори" className="absolute right-3 top-3 grid size-11 place-items-center rounded-sm hover:bg-bone focus-visible:outline focus-visible:outline-2">
                <X size={20} aria-hidden="true" />
              </button>
            </Dialog.Close>
            <div className="my-4 space-y-3">
              {ANALYTICS_DOMAIN && (
                <label className="flex cursor-pointer items-start gap-3 text-sm">
                  <input type="checkbox" className="mt-0.5 size-5 shrink-0 accent-ink" checked={draft.analytics} onChange={(event) => setDraft({ ...draft, analytics: event.target.checked })} />
                  <span><strong className="block">Статистика на сайта</strong> Plausible измерва посещенията без аналитични бисквитки.</span>
                </label>
              )}
              <label className="flex cursor-pointer items-start gap-3 text-sm">
                <input type="checkbox" className="mt-0.5 size-5 shrink-0 accent-ink" checked={draft.demo} onChange={(event) => setDraft({ ...draft, demo: event.target.checked })} />
                <span><strong className="block">Вградено демо на магазина</strong> Зарежда demo.automationaid.eu, където може да се използват бисквитки и локално хранилище.</span>
              </label>
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" className={buttonStyle} onClick={() => save(OPTIONAL_OFF)}>Отказвам всичко</button>
              <button type="button" className={buttonStyle} onClick={() => save(draft)}>Запази избора</button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </PrivacyPreferencesContext.Provider>
  );
}
