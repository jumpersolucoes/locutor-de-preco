import { describe, expect, it } from "vitest";
import { offer } from "@/config/offer";

// Parcelamento informado pelo usuário: 12x19.99.
describe("Oferta na landing page", () => {
  it("define a oferta como 12 parcelas de R$ 19,99", () => {
    expect(offer.price).toBe("12x de R$ 19,99");
  });
});
