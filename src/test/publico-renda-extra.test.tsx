import { render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { describe, expect, it } from "vitest";

import { Route } from "@/routes/index";

const Page = Route.options.component as unknown as () => ReactElement;

// The user's audience is people looking for extra income. The page must not
// frame the student as someone who makes pizza for family and can't sell.
describe("Público: renda extra, não hobby em família", () => {
  it("traz a frase de renda extra no lugar da antiga", () => {
    render(<Page />);
    expect(screen.getByText("Muita gente tenta fazer renda extra com pizza e desiste no primeiro mês.")).toBeTruthy();
  });

  it("lista as três frases novas de para quem é", () => {
    render(<Page />);
    expect(screen.getByText("Para quem quer uma renda extra trabalhando de casa.")).toBeTruthy();
    expect(screen.getByText("Para quem nunca fez uma pizza e quer começar do zero.")).toBeTruthy();
    expect(screen.getByText("Para quem tem emprego e quer vender só na sexta e no sábado.")).toBeTruthy();
  });

  it("não fala em fazer pizza para a família e os amigos", () => {
    render(<Page />);
    expect(screen.queryByText("A família elogia, os amigos pedem. E mesmo assim a venda não dá dinheiro.")).toBeNull();
    expect(screen.queryByText("Para quem faz pizza só para a família e nunca vendeu.")).toBeNull();
    expect(screen.queryByText("O curso serve para fazer pizzas para a família e os amigos?")).toBeNull();
  });
});
