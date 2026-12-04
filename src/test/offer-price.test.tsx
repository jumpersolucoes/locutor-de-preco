import { render } from "@testing-library/react";
import type { ReactElement } from "react";
import { describe, expect, it } from "vitest";

import { offer } from "@/config/offer";
import { Route } from "@/routes/index";

const Page = Route.options.component as unknown as () => ReactElement;

// Parcelamento informado pelo usuário: 12x19,90.
describe("Oferta na landing page", () => {
  it("define a oferta como 12 parcelas de R$ 19,90", () => {
    expect(offer.price).toBe("12x de R$ 19,90");
  });

  it("mostra o mesmo preço no topo da página", () => {
    const { container } = render(<Page />);
    expect(container.textContent).toContain("12x de R$ 19,90");
    expect(container.textContent).not.toContain("29,90");
  });
});
