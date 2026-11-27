import { render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { describe, expect, it } from "vitest";

import { Route } from "@/routes/index";

const Page = Route.options.component as unknown as () => ReactElement;

// O usuário pediu a seção do fundador, com os fatos confirmados e um espaço reservado
// para o vídeo que ele ainda vai gravar.
describe("Seção do fundador", () => {
  it("mostra o fundador com os fatos confirmados", () => {
    render(<Page />);
    expect(screen.getByText("Gil, fundador do Método Pizza e Renda")).toBeTruthy();
    for (const fact of ["Ex-CLT", "10 anos de pizzaria", "4 lojas abertas", "Atendimento no WhatsApp"]) {
      expect(screen.getByText(fact)).toBeTruthy();
    }
  });

  it("reserva o espaço do vídeo do fundador", () => {
    render(<Page />);
    expect(screen.getByText("Vídeo do fundador")).toBeTruthy();
    expect(screen.getByText("Espaço reservado. O vídeo entra aqui quando estiver pronto.")).toBeTruthy();
  });
});
