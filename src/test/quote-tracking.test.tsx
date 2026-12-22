import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { QuoteForm } from "@/components/site/QuoteForm";
import { en } from "@/i18n/messages/quote";

const mocks = vi.hoisted(() => ({ submit: vi.fn(), navigate: vi.fn(), pixel: vi.fn() }));
vi.mock("@/lib/meta-pixel", () => ({ trackPixel: mocks.pixel }));
vi.mock("@/lib/quote-submit", async (original) => ({
  ...await original<typeof import("@/lib/quote-submit")>(),
  submitQuote: mocks.submit,
}));
vi.mock("@tanstack/react-router", () => ({ useNavigate: () => mocks.navigate }));
vi.mock("@/content", () => ({ useContent: () => ({ services: [{ slug: "pools", title: "Pools" }] }) }));
vi.mock("@/i18n", () => ({ useT: () => ({ quote: en }) }));
vi.mock("@/i18n/locale", () => ({ useLocale: () => "en", langParam: () => "en" }));
vi.mock("@/components/site/primitives", () => ({ btn: { outline: "", primary: "" } }));

beforeEach(() => {
  mocks.submit.mockReset();
  mocks.navigate.mockReset();
  mocks.pixel.mockReset();
});
afterEach(() => {
  cleanup();
  delete window.__lovableEvents;
  vi.restoreAllMocks();
});

async function fillRequest() {
  fireEvent.change(screen.getByLabelText("Full name"), { target: { value: "Test Quote" } });
  fireEvent.change(screen.getByLabelText("Phone number"), { target: { value: "01000000000" } });
  fireEvent.click(screen.getByRole("button", { name: "Continue" }));
  fireEvent.change(await screen.findByLabelText("Service required"), { target: { value: "pools" } });
  fireEvent.change(screen.getByLabelText("Project location"), { target: { value: "Cairo" } });
  fireEvent.change(screen.getByLabelText("Property or project type"), { target: { value: "Villa" } });
  fireEvent.click(screen.getByRole("button", { name: "Continue" }));
  fireEvent.change(await screen.findByLabelText("Project description"), { target: { value: "Swimming pool quote request for testing." } });
  fireEvent.click(screen.getByRole("checkbox"));
  fireEvent.click(screen.getByRole("button", { name: "Submit Request" }));
}

describe("completed quote request tracking", () => {
  it("counts exactly once only after the saved request is confirmed, without personal data", async () => {
    const track = vi.fn(() => null);
    window.__lovableEvents = { track };
    let confirm: ((value: { ok: true }) => void) | undefined;
    mocks.submit.mockImplementation(() => new Promise<{ ok: true }>((resolve) => { confirm = resolve; }));
    render(<QuoteForm />);
    await fillRequest();
    await waitFor(() => expect(mocks.submit).toHaveBeenCalledTimes(1));
    expect(track).not.toHaveBeenCalled();
    expect(mocks.pixel).not.toHaveBeenCalled();
    if (!confirm) throw new Error("Submission was not started");
    confirm({ ok: true });
    await waitFor(() => expect(track).toHaveBeenCalledTimes(1));
    expect(track).toHaveBeenCalledWith("project.quote_request_submitted");
    expect(mocks.pixel).toHaveBeenCalledTimes(1);
    expect(mocks.pixel).toHaveBeenCalledWith("Lead");
    expect(mocks.navigate).toHaveBeenCalledTimes(1);
  });

  it("does not count failed submissions or navigate to thank you", async () => {
    const track = vi.fn(() => null);
    window.__lovableEvents = { track };
    mocks.submit.mockRejectedValue(new Error("Save failed"));
    const alert = vi.spyOn(window, "alert").mockImplementation(() => {});
    render(<QuoteForm />);
    await fillRequest();
    await waitFor(() => expect(alert).toHaveBeenCalledTimes(1));
    expect(track).not.toHaveBeenCalled();
    expect(mocks.pixel).not.toHaveBeenCalled();
    expect(mocks.navigate).not.toHaveBeenCalled();
  });

  it("still completes the request when the tracker is absent", async () => {
    mocks.submit.mockResolvedValue({ ok: true });
    render(<QuoteForm />);
    await fillRequest();
    await waitFor(() => expect(mocks.navigate).toHaveBeenCalledTimes(1));
  });
});