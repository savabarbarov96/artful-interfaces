import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it, vi } from "vitest";
import { PRIVACY_MAX_AGE, PRIVACY_STORAGE_KEY, usePrivacyPreferences } from "@/lib/privacy-preferences";
import PrivacyPreferencesProvider from "./PrivacyPreferences";

vi.mock("@/lib/privacy-preferences", async (importOriginal) => ({
  ...await importOriginal<typeof import("@/lib/privacy-preferences")>(),
  ANALYTICS_DOMAIN: "test.example",
}));

function SettingsEntry() {
  const { choices, openSettings } = usePrivacyPreferences();
  return (
    <>
      <button type="button" onClick={openSettings}>Настройки от долната част на сайта</button>
      {choices.demo && <p>Демото е разрешено</p>}
    </>
  );
}

function renderPreferences() {
  return render(
    <MemoryRouter initialEntries={["/website?email=private#contact"]}>
      <PrivacyPreferencesProvider><SettingsEntry /></PrivacyPreferencesProvider>
    </MemoryRouter>,
  );
}

afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.unstubAllGlobals();
});

it("stores refusal without loading analytics or enabling the demo, including after reload", () => {
  const request = vi.fn().mockResolvedValue(new Response());
  vi.stubGlobal("fetch", request);
  const initial = renderPreferences();
  expect(request).not.toHaveBeenCalled();
  expect(screen.queryByText("Демото е разрешено")).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Отказвам" }));
  expect(JSON.parse(localStorage.getItem(PRIVACY_STORAGE_KEY)!)).toMatchObject({ analytics: false, demo: false });
  initial.unmount();
  renderPreferences();
  expect(screen.queryByRole("button", { name: "Отказвам" })).not.toBeInTheDocument();
  expect(request).not.toHaveBeenCalled();
});

it("lets visitors enable just analytics and withdraw it via the settings entry", () => {
  const request = vi.fn().mockResolvedValue(new Response());
  vi.stubGlobal("fetch", request);
  const initial = renderPreferences();
  fireEvent.click(screen.getByRole("button", { name: "Настройки" }));
  const settings = within(screen.getByRole("dialog"));
  fireEvent.click(settings.getByRole("checkbox", { name: /Статистика на сайта/ }));
  fireEvent.click(settings.getByRole("button", { name: "Запази избора" }));
  expect(request).toHaveBeenCalledTimes(1);
  expect(request).toHaveBeenCalledWith("https://plausible.io/api/event", expect.objectContaining({ credentials: "omit" }));
  expect(JSON.parse(request.mock.calls[0][1].body)).toMatchObject({ name: "pageview", url: `${location.origin}/website` });
  expect(screen.queryByText("Демото е разрешено")).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "Настройки от долната част на сайта" }));
  fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Отказвам всичко" }));
  initial.unmount();
  renderPreferences();
  expect(request).toHaveBeenCalledTimes(1);
});

it("asks again after the saved decision expires", () => {
  const request = vi.fn();
  vi.stubGlobal("fetch", request);
  localStorage.setItem(PRIVACY_STORAGE_KEY, JSON.stringify({ analytics: true, demo: true, savedAt: Date.now() - PRIVACY_MAX_AGE }));
  renderPreferences();
  expect(screen.getByRole("button", { name: "Отказвам" })).toBeVisible();
  expect(screen.queryByText("Демото е разрешено")).not.toBeInTheDocument();
  expect(request).not.toHaveBeenCalled();
});
