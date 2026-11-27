
import type { Category, Split } from "../types";

export interface ExpenseFormData {
  description: string;
  amount: number;
  paidBy: string;
  date: string;
  category: string;
  split: Split;
}

export function validateExpense(
  expense: ExpenseFormData,
  memberIds: string[]
): Record<string, string> {

  const errors: Record<string, string> = {};

  // Description validation
  if (!expense.description.trim()) {
    errors.description = "Description is required";
  } else if (expense.description.length > 60) {
    errors.description = "Description must be at most 60 characters";
  }

  // Amount validation (amount is in paise)
  if (!Number.isInteger(expense.amount)) {
    errors.amount = "Amount must have no more than 2 decimals";
  } else if (expense.amount <= 0) {
    errors.amount = "Amount must be more than ₹0";
  } else if (expense.amount > 100000000) {
    errors.amount = "Amount cannot exceed ₹10,00,000";
  }

  // Payer validation
  if (!memberIds.includes(expense.paidBy)) {
    errors.paidBy = "Please select a valid payer";
  }

  // Date validation
  const today = new Date();
  const localToday = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
  ].join("-");

  if (!expense.date) {
    errors.date = "Date is required";
  } else if (
    !/^\d{4}-\d{2}-\d{2}$/.test(expense.date) ||
    new Date(`${expense.date}T00:00:00`).toString() === "Invalid Date" ||
    new Date(`${expense.date}T00:00:00`).toISOString().slice(0, 10) !== expense.date
  ) {
    errors.date = "Please enter a valid date";
  } else if (expense.date > localToday) {
    errors.date = "Date cannot be in the future";
  }

  // Category validation
  const categories: Category[] = [
    "Food",
    "Travel",
    "Stay",
    "Activities",
    "Other"
  ];

  if (!categories.includes(expense.category as Category)) {
    errors.category = "Please select a valid category";
  }

  // Split validation
  if (expense.split.type === "equal") {
    if (expense.split.memberIds.length === 0) {
      errors.split = "Select at least one member";
    } else if (
      expense.split.memberIds.some(
        (id) => !memberIds.includes(id)
      )
    ) {
      errors.split = "Invalid member selected";
    }
  }

  if (expense.split.type === "exact") {
    const shares = Object.values(expense.split.shares);

    if (shares.some((share) => !Number.isInteger(share) || share < 0)) {
      errors.split = "Exact amounts must be non-negative paise values";
    } else {
      const total = shares.reduce((sum, share) => sum + share, 0);
      const difference = expense.amount - total;

      if (difference !== 0) {
        errors.split =
          difference > 0
            ? `${difference} paise left to assign`
            : `${Math.abs(difference)} paise over`;
      }
    }
  }

  if (expense.split.type === "percent") {
    const shares = Object.values(expense.split.shares);

    if (
      shares.some(
        (share) =>
          !Number.isFinite(share) ||
          share < 0 ||
          share > 100 ||
          Math.abs(share * 100 - Math.round(share * 100)) > 1e-8
      )
    ) {
      errors.split = "Percentages must be between 0 and 100 with up to 2 decimals";
    } else {
      const total = shares.reduce((sum, share) => sum + share, 0);

      if (Math.abs(total - 100) > 1e-8) {
        errors.split = "Percentages must add up to exactly 100%";
      }
    }
  }

  return errors;
}
