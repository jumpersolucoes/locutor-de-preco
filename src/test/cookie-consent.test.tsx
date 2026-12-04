import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { CookieConsent } from "@/components/landing/cookie-consent";

afterEach(() => {
  localStorage.clear();
  document.getElementById("meta-pixel")?.remove();
  vi.useRealTimers();
});

describe("Consentimento de cookies", () => {
  it("não carrega publicidade antes da escolha e salva a personalização", () => {
    vi.useFakeTimers();
    render(<CookieConsent />);
    act(() => vi.advanceTimersByTime(900));
    expect(document.getElementById("meta-pixel")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "Personalizar" }));
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.click(screen.getByRole("button", { name: "Salvar escolhas" }));

    expect(JSON.parse(localStorage.getItem("pr-consent") || "null").ads).toBe(true);
    expect(document.getElementById("meta-pixel")).not.toBeNull();
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("guarda a recusa sem carregar o Pixel", () => {
    vi.useFakeTimers();
    document.getElementById("meta-pixel")?.remove();
    render(<CookieConsent />);
    act(() => vi.advanceTimersByTime(900));
    fireEvent.click(screen.getByRole("button", { name: "Recusar" }));
    expect(JSON.parse(localStorage.getItem("pr-consent") || "null").ads).toBe(false);
    expect(document.getElementById("meta-pixel")).toBeNull();
  });
});
