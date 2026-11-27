
import type { Split } from "../types";

export function calculateShares(
  amount: number,
  split: Split
): Record<string, number> {
  const shares: Record<string, number> = {};

  if (split.type === "equal") {
    const members = split.memberIds;
    const count = members.length;

    if (count === 0) return shares;

    const baseShare = Math.floor(amount / count);
    const remainingPaise = amount % count;

    members.forEach((memberId, index) => {
      shares[memberId] =
        baseShare + (index < remainingPaise ? 1 : 0);
    });

    return shares;
  }

  if (split.type === "exact") {
    return { ...split.shares };
  }

  // Percentage split using the largest-remainder method
  const entries = Object.entries(split.shares);

  if (entries.length === 0) return shares;

  let allocatedPaise = 0;

  const remainders = entries.map(([memberId, percentage], index) => {
    const exactShare = (amount * percentage) / 100;
    const wholePaise = Math.floor(exactShare);

    shares[memberId] = wholePaise;
    allocatedPaise += wholePaise;

    return {
      memberId,
      remainder: exactShare - wholePaise,
      index,
    };
  });

  const remainingPaise = amount - allocatedPaise;

  remainders
    .sort((a, b) => {
      if (b.remainder !== a.remainder) {
        return b.remainder - a.remainder;
      }
      return a.index - b.index;
    })
    .slice(0, remainingPaise)
    .forEach(({ memberId }) => {
      shares[memberId] += 1;
    });

  return shares;
}
