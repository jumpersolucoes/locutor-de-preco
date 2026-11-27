import { render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { describe, expect, it } from "vitest";

import { Route } from "@/routes/index";

const Page = Route.options.component as unknown as () => ReactElement;

// O usuário pediu para manter só o título e a frase do passo a passo, sem os cartões.
describe("Nosso diferencial: só o aviso do clique por clique", () => {
  it("mantém o título e a frase do passo a passo do Facebook", () => {
    render(<Page />);
    expect(screen.getByText("A tela real do Facebook, clique por clique")).toBeTruthy();
    expect(screen.getByText("Você acompanha cada clique junto com a aula, bem de perto. É muito fácil de acompanhar.")).toBeTruthy();
  });

  it("não mostra mais os cartões de passo a passo", () => {
    render(<Page />);
    expect(screen.queryByText("Abra o Gerenciador de Anúncios")).toBeNull();
    expect(screen.queryByText("Escolha o objetivo do anúncio")).toBeNull();
    expect(screen.queryByText("Defina a região e o orçamento")).toBeNull();
    expect(screen.queryByText("Publique e acompanhe os pedidos")).toBeNull();
  });
});
