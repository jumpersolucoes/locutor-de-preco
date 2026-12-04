import { render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { describe, expect, it } from "vitest";

import { Route } from "@/routes/index";

const Page = Route.options.component as unknown as () => ReactElement;

describe("Seção de garantia", () => {
  it("mostra a garantia de 7 dias e informa a plataforma de hospedagem", () => {
    render(<Page />);
    expect(screen.getByRole("heading", { name: "Garantia incondicional de 7 dias" })).toBeTruthy();
    expect(screen.getByText(/O curso está hospedado na plataforma Kiwify\./)).toBeTruthy();
  });
});
