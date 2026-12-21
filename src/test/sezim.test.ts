import { describe, it, expect } from "vitest";
import { products, translateDemo } from "../lib/sezim";
import { contactSchema } from "../lib/contact-schema";
describe("SEZIM requirements", () => {
  it("keeps planned device prices in tenge", () =>
    expect(products.map((p) => p.price)).toEqual([24990, 19990, 39990, 14990]));
  it("translates the supplied bus-stop example", () =>
    expect(translateDemo("Where is the nearest bus stop?", "en", "kz")).toBe(
      "Ең жақын автобус аялдамасы қай жерде?",
    ));
  it("never fabricates a translation of unsupported text", () =>
    expect(translateDemo("Something unknown", "en", "kz")).toBeNull());
  it("rejects empty messages and invalid email", () => {
    expect(
      contactSchema.safeParse({ name: "A", email: "not-email", message: "hello" }).success,
    ).toBe(false);
    expect(
      contactSchema.safeParse({ name: "A", email: "a@example.com", message: " " }).success,
    ).toBe(false);
  });
});
