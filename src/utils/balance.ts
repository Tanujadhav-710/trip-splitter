
import type { Expense, Member } from "../types";
import { calculateShares } from "./split";

export function calculateBalances(
  members: Member[],
  expenses: Expense[]
): Record<string, number> {
  const balances: Record<string, number> = {};

  // Every member starts with a zero balance.
  members.forEach((member) => {
    balances[member.id] = 0;
  });

  expenses.forEach((expense) => {
    // Money paid increases the payer's balance.
    balances[expense.paidBy] =
      (balances[expense.paidBy] ?? 0) + expense.amount;

    // Money owed by each participant decreases their balance.
    const shares = calculateShares(
      expense.amount,
      expense.split
    );

    Object.entries(shares).forEach(([memberId, share]) => {
      balances[memberId] =
        (balances[memberId] ?? 0) - share;
    });
  });

  return balances;
}
