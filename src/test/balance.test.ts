
import { describe, it, expect } from "vitest";
import { calculateBalances } from "../utils/balance";

describe("calculateBalances", () => {
  it("should calculate balances correctly for an equal split", () => {
    const members = [
      { id: "m1", name: "Aarav" },
      { id: "m2", name: "Diya" },
      { id: "m3", name: "Kabir" },
    ];

    const expenses = [
      {
        id: "e1",
        description: "Dinner",
        amount: 10000,
        paidBy: "m1",
        date: "2026-03-12",
        category: "Food" as const,
        split: {
          type: "equal" as const,
          memberIds: ["m1", "m2", "m3"],
        },
      },
    ];

    const result = calculateBalances(members, expenses);

    expect(result).toEqual({
      m1: 6666,
      m2: -3333,
      m3: -3333,
    });
  });
});
