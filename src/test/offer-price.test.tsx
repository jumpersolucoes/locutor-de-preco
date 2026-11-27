import { render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { describe, expect, it } from "vitest";

import { Route } from "@/routes/index";

const Page = Route.options.component as unknown as () => ReactElement;

// Confirmed offer: 12x de R$ 19,90 ou R$ 199,00 à vista; no struck-through reference price.
describe("Oferta na landing page", () => {
  it("mostra 12x de R$ 19,90", () => {
    render(<Page />);
    expect(screen.getAllByText("12x de R$ 19,90").length).toBeGreaterThan(0);
  });
  it("mostra R$ 199,00 à vista", () => {
    render(<Page />);
    expect(screen.getAllByText("ou R$ 199,00 à vista").length).toBeGreaterThan(0);
  });
  it("não mostra o preço riscado de R$ 999,99", () => {
    render(<Page />);
    expect(screen.queryByText(/999,99/)).toBeNull();
  });
});
