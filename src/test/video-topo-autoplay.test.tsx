import { render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { describe, expect, it } from "vitest";

import { Route } from "@/routes/index";

const Page = Route.options.component as unknown as () => ReactElement;

const TOP_VIDEO = "Apresentação do Método Pizza e Renda";

// O usuário pediu que o primeiro vídeo já entre produzindo e com áudio.
// O navegador só libera o início automático se o vídeo entrar silencioso, então
// ele começa mudo e o som entra no primeiro toque do visitante fora do player.
describe("Primeiro vídeo do topo", () => {
  it("entra produzindo sozinho, com controle do player", () => {
    render(<Page />);
    const video = screen.getByLabelText(TOP_VIDEO) as HTMLVideoElement;
    expect(video.autoplay).toBe(true);
    expect(video.muted).toBe(true);
    expect(video.getAttribute("playsinline")).not.toBeNull();
    expect(video.getAttribute("preload")).toBe("auto");
  });

  it("liga o som no primeiro toque do visitante fora do player", () => {
    render(<Page />);
    const video = screen.getByLabelText(TOP_VIDEO) as HTMLVideoElement;
    window.dispatchEvent(new Event("pointerdown"));
    expect(video.muted).toBe(false);
  });

  it("liga o som ao rolar a página", () => {
    render(<Page />);
    const video = screen.getByLabelText(TOP_VIDEO) as HTMLVideoElement;
    window.dispatchEvent(new Event("wheel"));
    expect(video.muted).toBe(false);
  });

  it("deixa o controle do player decidir quando o clique é nele", () => {
    render(<Page />);
    const video = screen.getByLabelText(TOP_VIDEO) as HTMLVideoElement;
    video.dispatchEvent(new Event("pointerdown", { bubbles: true }));
    expect(video.muted).toBe(true);
  });
});
