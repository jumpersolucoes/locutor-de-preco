import { render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { describe, expect, it } from "vitest";

import { Route } from "@/routes/index";

const Page = Route.options.component as unknown as () => ReactElement;

// O usuário pediu o botão de som fora da página: o vídeo de preparo continua
// no ar sem som e sem botão, e o controle do próprio player fica disponível.
describe("Som do vídeo do topo", () => {
  it("não mostra mais o botão de som", () => {
    render(<Page />);
    expect(screen.queryByRole("button", { name: /som do vídeo/i })).toBeNull();
    expect(screen.queryByText("Ativar som do vídeo")).toBeNull();
    expect(screen.queryByText("Som ligado, tocar para silenciar")).toBeNull();
  });

  it("mantém o vídeo de preparo no ar sem som", () => {
    render(<Page />);
    const video = screen.getByLabelText("Pizza artesanal sendo preparada numa cozinha de casa") as HTMLVideoElement;
    expect(video.muted).toBe(true);
    expect(video.autoplay).toBe(true);
  });
});
