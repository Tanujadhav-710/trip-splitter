
 // @vitest-environment jsdom

import { describe, it, expect, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { MemoryRouter } from "react-router-dom";

import AddExpense from "../pages/AddExpense";
import expenseReducer from "../features/expenses/expenseSlice";
afterEach(() => {
  cleanup();
});

function renderAddExpense() {
  const store = configureStore({
    reducer: {
      expenses: expenseReducer,
    },
    preloadedState: {
      expenses: {
        members: [
          { id: "m1", name: "Aarav" },
          { id: "m2", name: "Diya" },
        ],
        expenses: [],
      },
    },
  });

  render(
    <Provider store={store}>
      <MemoryRouter>
        <AddExpense />
      </MemoryRouter>
    </Provider>
  );

  return store;
}

describe("Add Expense Form", () => {
  it("should display validation errors when submitted empty", () => {
    renderAddExpense();

    fireEvent.click(
      screen.getByRole("button", { name: "Save Expense" })
    );

    expect(screen.getByText("Description is required.")).toBeTruthy();
    expect(screen.getByText(/Enter an amount between/)).toBeTruthy();
    expect(screen.getByText("Please select who paid.")).toBeTruthy();
    expect(
      screen.getByText("Select at least one member for the split.")
    ).toBeTruthy();
  });

  it("should save a valid expense", () => {
    const store = renderAddExpense();

    fireEvent.change(screen.getByLabelText("Description"), {
      target: { value: "Dinner" },
    });

    fireEvent.change(screen.getByLabelText("Amount (₹)"), {
      target: { value: "100" },
    });

    fireEvent.change(screen.getByLabelText("Paid By"), {
      target: { value: "m1" },
    });

    fireEvent.change(screen.getByLabelText("Date"), {
      target: { value: new Date().toISOString().slice(0, 10) },
    });

    fireEvent.click(screen.getByLabelText("Aarav"));

    fireEvent.click(
      screen.getByRole("button", { name: "Save Expense" })
    );

    const savedExpenses = store.getState().expenses.expenses;

    expect(savedExpenses).toHaveLength(1);
    expect(savedExpenses[0].description).toBe("Dinner");
    expect(savedExpenses[0].amount).toBe(10000);
    expect(savedExpenses[0].paidBy).toBe("m1");
  });
});
