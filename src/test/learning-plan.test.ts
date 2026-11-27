import { describe, expect, it } from "vitest";
import { learningPlan } from "@/config/learning-plan";

describe("Primeiros marcos do aluno", () => {
  it("prevê o preparo das pizzas já na primeira semana", () => {
    expect(learningPlan.preparationWeek).toBe(1);
  });

  it("define as primeiras 20 pizzas como meta de vendas, não garantia", () => {
    expect(learningPlan.initialSalesTarget).toBe(20);
    expect(learningPlan.salesAreGuaranteed).toBe(false);
  });
});