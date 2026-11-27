
import { useState } from "react";
import {
  useAppSelector,
  useAppDispatch
} from "../app/hooks";
import { formatMoney } from "../utils/money";
import type { Category } from "../types";
import { deleteExpense } from "../features/expenses/expenseSlice";

function ExpenseTable() {
  const dispatch = useAppDispatch();

  const expenses = useAppSelector(
    (state) => state.expenses.expenses
  );

  const members = useAppSelector(
    (state) => state.expenses.members
  );

  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const filteredExpenses = expenses
    .filter(
      (expense) =>
        selectedCategory === "All" ||
        expense.category === selectedCategory
    )
    .sort((a, b) => b.date.localeCompare(a.date));

  const totalAmount = filteredExpenses.reduce(
    (total, expense) => total + expense.amount,
    0
  );

  const categories: Category[] = [
    "Food",
    "Travel",
    "Stay",
    "Activities",
    "Other"
  ];

  return (
    <section className="expense-history">
      <h2>Expense History</h2>

      <div className="expense-toolbar">
        <div className="filter-group">
          <label htmlFor="category-filter">
            Filter by category
          </label>

          <select
            id="category-filter"
            value={selectedCategory}
            onChange={(event) =>
              setSelectedCategory(event.target.value)
            }
          >
            <option value="All">All Categories</option>

            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <p className="expense-total">
          Total shown:{" "}
          <strong>{formatMoney(totalAmount)}</strong>
        </p>
      </div>
      {filteredExpenses.length === 0 ? (
  <div className="empty-state">
    {expenses.length === 0 ? (
      <>
        <h3>No expenses yet</h3>
        <p>Add your first trip expense to get started.</p>
      </>
    ) : (
      <>
        <h3>No expenses found</h3>
        <p>There are no expenses in this category.</p>
      </>
    )}
  </div>

      
      ) : (
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Category</th>
              <th>Paid By</th>
              <th>Amount</th>
              <th>Split</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredExpenses.map((expense) => (
              <tr key={expense.id}>
                <td>{expense.date}</td>
                <td>{expense.description}</td>
                <td>{expense.category}</td>
                <td>
                  {members.find(
                    (member) => member.id === expense.paidBy
                  )?.name ?? "Unknown"}
                </td>
                <td>{formatMoney(expense.amount)}</td>
                <td>
                  {expense.split.type === "equal"
                    ? "Equal"
                    : expense.split.type === "exact"
                    ? "Exact"
                    : "Percentage"}
                </td>
                <td>
                  <button
                    type="button"
                    onClick={() => {
                      const confirmed = window.confirm(
                        "Are you sure you want to delete this expense?"
                      );

                      if (confirmed) {
                        dispatch(deleteExpense(expense.id));
                      }
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

export default ExpenseTable;
