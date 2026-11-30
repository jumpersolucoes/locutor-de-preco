import { render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { describe, expect, it } from "vitest";

import { Route } from "@/routes/index";
import fundadorVideo from "@/assets/fundador-historia.mp4.asset.json";

const Page = Route.options.component as unknown as () => ReactElement;

// O usuário pediu o texto do fundador logo abaixo do vídeo do fundador,
// sem o quadro de espaço reservado para um vídeo que ele ainda vai gravar.
describe("Seção do fundador", () => {
  it("mostra o fundador com os fatos confirmados", () => {
    render(<Page />);
    expect(screen.getByText("Gil, fundador do Método Pizza e Renda")).toBeTruthy();
    for (const fact of ["Ex-CLT", "10 anos de pizzaria", "4 lojas abertas", "Atendimento no WhatsApp"]) {
      expect(screen.getByText(fact)).toBeTruthy();
    }
  });

  it("explica como funciona logo abaixo do vídeo", () => {
    const { container } = render(<Page />);
    expect(screen.getByText("Como funciona")).toBeTruthy();
    expect(
      screen.getByText(
        "Você entra na plataforma Kiwify, assiste às aulas no seu ritmo e avança uma etapa de cada vez: organizar a cozinha, fazer as primeiras pizzas, calcular custos e preços, montar o cardápio e buscar as primeiras vendas.",
      ),
    ).toBeTruthy();

    const sections = Array.from(container.querySelectorAll("section"));
    const videoSection = sections.find((s) => s.querySelector("video[aria-label='Vídeo do Método Pizza e Renda']"));
    const founderSection = container.querySelector("section[aria-labelledby='fundador-title']");
    expect(videoSection).toBeTruthy();
    expect(founderSection).toBeTruthy();
    expect(videoSection!.compareDocumentPosition(founderSection!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    const nextSection = founderSection!.nextElementSibling;
    expect(nextSection?.id).toBe("grade");
  });

  it("não mantém o quadro de espaço reservado para o vídeo", () => {
    render(<Page />);
    expect(screen.queryByText("Espaço reservado. O vídeo entra aqui quando estiver pronto.")).toBeNull();
  });

  // O usuário enviou o vídeo da história do fundador para entrar nessa seção.
  it("mostra o vídeo da história do fundador dentro da seção do fundador", () => {
    const { container } = render(<Page />);
    const founderSection = container.querySelector("section[aria-labelledby='fundador-title']");
    expect(founderSection).toBeTruthy();
    const video = founderSection!.querySelector("video[aria-label='Vídeo da história do fundador']");
    expect(video).toBeTruthy();
    expect(video!.getAttribute("controls")).not.toBeNull();
    expect(video!.getAttribute("preload")).toBe("metadata");
    const source = video!.querySelector("source");
    expect(source?.getAttribute("src")).toBe(fundadorVideo.url);
    expect(source?.getAttribute("type")).toBe("video/mp4");
  });
});
