import { describe, expect, it } from "vitest";
import { article84Award, article85Factor } from "./saudiAward";

describe("article85Factor", () => {
  it("pays nothing under two years", () => {
    expect(article85Factor(0)).toBe(0);
    expect(article85Factor(1.99)).toBe(0);
  });

  it("pays a third from the second anniversary", () => {
    expect(article85Factor(2)).toBeCloseTo(1 / 3);
    expect(article85Factor(4.9)).toBeCloseTo(1 / 3);
  });

  it("still pays a third at exactly five years", () => {
    expect(article85Factor(5)).toBeCloseTo(1 / 3);
  });

  it("pays two thirds only above five years", () => {
    expect(article85Factor(5.001)).toBeCloseTo(2 / 3);
    expect(article85Factor(9.99)).toBeCloseTo(2 / 3);
  });

  it("pays the full award from the tenth anniversary", () => {
    expect(article85Factor(10)).toBe(1);
    expect(article85Factor(23)).toBe(1);
  });
});

describe("article84Award", () => {
  it("gives half a month per year inside the first five", () => {
    expect(article84Award(4, 10000)).toBe(20000);
    expect(article84Award(5, 10000)).toBe(25000);
  });

  it("gives a full month per year after the fifth", () => {
    expect(article84Award(7, 10000)).toBe(45000);
  });

  it("pro-rates a part year", () => {
    expect(article84Award(2.5, 12000)).toBe(15000);
    expect(article84Award(6.5, 12000)).toBeCloseTo(48000);
  });

  it("never returns a negative award", () => {
    expect(article84Award(3, -5000)).toBe(0);
    expect(article84Award(-3, 5000)).toBe(0);
  });
});
