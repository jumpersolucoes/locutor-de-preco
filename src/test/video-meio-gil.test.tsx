import { render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { describe, expect, it } from "vitest";

import { Route } from "@/routes/index";

const Page = Route.options.component as unknown as () => ReactElement;

describe("Seção do vídeo do meio", () => {
  it("apresenta o vídeo como a prática mostrada pelo Gil, fundador do método", () => {
    render(<Page />);
    expect(
      screen.getByText(
        "Veja como esse caminho funciona na prática com o Gil, fundador do método",
      ),
    ).toBeTruthy();
  });
});
