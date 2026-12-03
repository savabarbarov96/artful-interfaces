import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import Contact from "./Contact";

const { toast } = vi.hoisted(() => ({ toast: vi.fn() }));

vi.mock("@/hooks/use-toast", () => ({ useToast: () => ({ toast }) }));
vi.mock("@/components/wizard/ProjectWizard", () => ({
  useProjectWizard: () => ({ openWizard: vi.fn() }),
}));
vi.mock("@/components/home/primitives", () => ({
  useReveal: () => ({ ref: null, inView: true }),
  SectionHead: () => null,
  Cross: () => null,
}));

afterEach(() => {
  vi.unstubAllGlobals();
  toast.mockReset();
});

function fillForm() {
  render(<Contact />);
  fireEvent.change(screen.getByLabelText("Име"), { target: { value: "Проверка" } });
  fireEvent.change(screen.getByLabelText("Email"), { target: { value: "test@example.com" } });
  fireEvent.change(screen.getByLabelText("Съобщение"), { target: { value: "Тестово запитване" } });
  fireEvent.click(screen.getByRole("button", { name: "Изпрати запитване" }));
}

it("sends the contact form through the site API before confirming and clearing it", async () => {
  const request = vi.fn().mockResolvedValue(new Response(JSON.stringify({ success: true })));
  vi.stubGlobal("fetch", request);
  fillForm();

  await waitFor(() => expect(toast).toHaveBeenCalledWith(
    expect.objectContaining({ title: "Съобщението е изпратено!" }),
  ));
  expect(request).toHaveBeenCalledWith("/api/contact", expect.objectContaining({ method: "POST" }));
  expect(JSON.parse(request.mock.calls[0][1].body)).toEqual({
    name: "Проверка",
    email: "test@example.com",
    phone: "",
    message: "Тестово запитване",
    service: "Уебсайт",
  });
  expect(screen.getByLabelText("Съобщение")).toHaveValue("");
});

it("keeps the message available for retry when sending fails", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(
    JSON.stringify({ success: false }),
    { status: 502 },
  )));
  fillForm();

  await waitFor(() => expect(toast).toHaveBeenCalledWith(
    expect.objectContaining({ variant: "destructive" }),
  ));
  expect(screen.getByLabelText("Съобщение")).toHaveValue("Тестово запитване");
  expect(screen.getByRole("button", { name: "Изпрати запитване" })).toBeEnabled();
});
