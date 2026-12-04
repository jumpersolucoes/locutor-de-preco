import { render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { describe, expect, it } from "vitest";

import { Route } from "@/routes/index";

const Page = Route.options.component as unknown as () => ReactElement;

describe("Nosso diferencial", () => {
  it("apresenta o passo a passo real do Facebook", () => {
    render(<Page />);
    expect(screen.getByRole("heading", { name: "A tela real do Facebook, clique por clique." })).toBeTruthy();
    expect(screen.getByText(/Veja como esse caminho funciona na prática com o Gil, fundador do método/)).toBeTruthy();
    expect(screen.getByLabelText("Gil, fundador do método, explica como funcionam os anúncios para a região, 1 minuto e 50 segundos")).toBeTruthy();
  });

  it("mostra os três passos da divulgação", () => {
    render(<Page />);
    expect(screen.getByText("Crie o anúncio")).toBeTruthy();
    expect(screen.getByText("Escolha a região")).toBeTruthy();
    expect(screen.getByText("Acompanhe os resultados")).toBeTruthy();
  });
});
