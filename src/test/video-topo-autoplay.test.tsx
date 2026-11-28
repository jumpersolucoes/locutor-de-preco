import { render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { describe, expect, it } from "vitest";

import { Route } from "@/routes/index";

const Page = Route.options.component as unknown as () => ReactElement;

// O usuário pediu que o primeiro vídeo já entre rodando quando o cliente abre o site.
// Sem som automático: os navegadores só deixam o vídeo começar sozinho se ele entrar
// silencioso, e o controle do próprio player permite ligar o som com um clique.
describe("Primeiro vídeo do topo", () => {
  it("entra produzindo sozinho, silencioso, com controle do player", () => {
    render(<Page />);
    const video = screen.getByLabelText("Apresentação do Método Pizza e Renda") as HTMLVideoElement;
    expect(video.autoplay).toBe(true);
    expect(video.muted).toBe(true);
    expect(video.getAttribute("playsinline")).not.toBeNull();
    expect(video.getAttribute("preload")).toBe("auto");
  });
});
