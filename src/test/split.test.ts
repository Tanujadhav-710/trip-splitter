
import { describe, it, expect } from "vitest";
import { calculateShares } from "../utils/split";

describe("calculateShares", () => {
  it("should split ₹100 equally among 3 members", () => {
    const result = calculateShares(10000, {
      type: "equal",
      memberIds: ["m1", "m2", "m3"],
    });

    expect(result).toEqual({
      m1: 3334,
      m2: 3333,
      m3: 3333,
    });
  });

  it("should calculate exact shares correctly", () => {
    const result = calculateShares(10000, {
      type: "exact",
      shares: {
        m1: 4000,
        m2: 6000,
      },
    });

    expect(result).toEqual({
      m1: 4000,
      m2: 6000,
    });
  });

  it("should calculate percentage shares correctly", () => {
    const result = calculateShares(10000, {
      type: "percent",
      shares: {
        m1: 50,
        m2: 25,
        m3: 25,
      },
    });

    expect(result).toEqual({
      m1: 5000,
      m2: 2500,
      m3: 2500,
    });
  });
});
