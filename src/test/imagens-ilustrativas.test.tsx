import { render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { describe, expect, it } from "vitest";

import { Route } from "@/routes/index";

const Page = Route.options.component as unknown as () => ReactElement;

describe("Avisos de exemplos ilustrativos", () => {
  it("identifica o anúncio e os pedidos simulados como ilustrativos", () => {
    render(<Page />);
    expect(screen.getByText("Imagem ilustrativa")).toBeTruthy();
    expect(screen.getByText("Exemplo ilustrativo")).toBeTruthy();
    expect(screen.getByAltText("Celular mostrando um anúncio patrocinado de uma pizzaria de bairro no Facebook")).toBeTruthy();
  });
});
