import { describe, expect, it } from "vitest";
import { offer } from "@/config/offer";

// Parcelamento informado pelo usuário: 12x29.90.
describe("Oferta na landing page", () => {
  it("define a oferta como 12 parcelas de R$ 29,90", () => {
    expect(offer.price).toBe("12x de R$ 29,90");
  });
});
