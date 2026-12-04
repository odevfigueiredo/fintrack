import { describe, expect, it } from "vitest";
import { createTransactionSchema, registerSchema } from "@fintrack/shared";

describe("shared validation", () => {
  it("normaliza e-mail de cadastro", () => {
    const parsed = registerSchema.parse({
      name: "Ana Souza",
      email: "ANA@EXAMPLE.COM",
      password: "supersecret"
    });

    expect(parsed.email).toBe("ana@example.com");
  });

  it("rejeita transação sem valor positivo", () => {
    expect(() =>
      createTransactionSchema.parse({
        title: "Cafe",
        amount: 0,
        type: "expense",
        categoryId: "category-id",
        date: "2026-04-29"
      })
    ).toThrow();
  });
});


describe("regression boundaries", () => {
  const valid = { title: "Mercado", amount: 12.5, type: "expense", categoryId: "category-id", date: "2026-04-29" };
  it("rejects negative amounts, invalid dates and missing categories", () => {
    for (const change of [{ amount: -1 }, { date: "invalid-date" }, { categoryId: "" }]) {
      expect(createTransactionSchema.safeParse({ ...valid, ...change }).success).toBe(false);
    }
  });
  it("rejects invalid registration email and short passwords", () => {
    expect(registerSchema.safeParse({ name: "Ana", email: "not-email", password: "longpassword" }).success).toBe(false);
    expect(registerSchema.safeParse({ name: "Ana", email: "ana@example.com", password: "short" }).success).toBe(false);
  });
});
