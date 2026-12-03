import { createContext, useContext } from "react";

export const ANALYTICS_DOMAIN = import.meta.env.VITE_ANALYTICS_DOMAIN?.trim();
export const PRIVACY_STORAGE_KEY = "automationaid:privacy:v1";
export const PRIVACY_MAX_AGE_DAYS = 180;
export const PRIVACY_MAX_AGE = PRIVACY_MAX_AGE_DAYS * 24 * 60 * 60 * 1000;

export interface PrivacyChoices {
  analytics: boolean;
  demo: boolean;
}

export const OPTIONAL_OFF: PrivacyChoices = { analytics: false, demo: false };

export interface PrivacyDecision extends PrivacyChoices {
  savedAt: number;
}

export function readPrivacyDecision(): PrivacyDecision | null {
  try {
    const record = JSON.parse(localStorage.getItem(PRIVACY_STORAGE_KEY) ?? "null");
    const now = Date.now();
    if (
      !record ||
      typeof record.analytics !== "boolean" ||
      typeof record.demo !== "boolean" ||
      !Number.isFinite(record.savedAt) ||
      record.savedAt > now ||
      now - record.savedAt >= PRIVACY_MAX_AGE
    ) return null;

    return record;
  } catch {
    return null;
  }
}

export const PrivacyPreferencesContext = createContext({
  choices: OPTIONAL_OFF,
  openSettings: () => {},
});

export const usePrivacyPreferences = () => useContext(PrivacyPreferencesContext);
