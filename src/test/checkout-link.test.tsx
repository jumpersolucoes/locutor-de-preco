import { fireEvent, render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { describe, expect, it, vi } from "vitest";

import { offer } from "@/config/offer";
import { loadAdvertisingTrackers } from "@/lib/tracking";
import { Route } from "@/routes/index";

const Page = Route.options.component as unknown as () => ReactElement;
const CHECKOUT = "https://pay.kiwify.com.br/Fjaph5N";

describe("Links de matrícula", () => {
  it("usa a página de pagamento confirmada", () => {
    expect(offer.checkoutUrl).toBe(CHECKOUT);
  });

  it("leva os quatro botões de compra para o mesmo checkout", () => {
    const { container } = render(<Page />);
    const links = Array.from(container.querySelectorAll(`a[href="${CHECKOUT}"]`));
    expect(links).toHaveLength(4);
    expect(screen.getAllByText("Quero entrar no Método Pizza e Renda")[0]?.closest("a")?.getAttribute("href")).toBe(CHECKOUT);
  });

  it("registra InitiateCheckout ao clicar na matrícula depois do consentimento", () => {
    const fbq = vi.fn();
    window.fbq = fbq;
    loadAdvertisingTrackers();
    render(<Page />);
    const cta = screen.getAllByText("Quero entrar no Método Pizza e Renda")[0]?.closest("a") as HTMLAnchorElement;
    cta.addEventListener("click", (event) => event.preventDefault());
    fireEvent.click(cta);
    expect(fbq).toHaveBeenCalledWith("track", "InitiateCheckout");
  });
});
