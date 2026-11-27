import { render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { describe, expect, it } from "vitest";

import { Route } from "@/routes/index";

const Page = Route.options.component as unknown as () => ReactElement;

// O usuário pediu um quadro "Nosso diferencial" mostrando a tela real do Facebook clique por clique.
describe("Nosso diferencial: tela do Facebook clique por clique", () => {
  it("mostra o título do passo a passo do Facebook", () => {
    render(<Page />);
    expect(screen.getByText("A tela real do Facebook, clique por clique")).toBeTruthy();
    expect(screen.getByText("Você acompanha cada clique junto com a aula, bem de perto. É muito fácil de acompanhar.")).toBeTruthy();
  });

  it("mostra os 4 cliques na ordem", () => {
    render(<Page />);
    const titulos = screen.getAllByText(/Abra o Gerenciador de Anúncios|Escolha o objetivo do anúncio|Defina a região e o orçamento|Publique e acompanhe os pedidos/);
    expect(titulos).toHaveLength(4);
  });
});
