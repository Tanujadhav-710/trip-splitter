
import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { store } from "./app/store";
import App from "./App";
import "./index.css";
import sampleData from "./data/sample-data";
import { setInitialData } from "./features/expenses/expenseSlice";
import type { TripData } from "./types";

function isValidTripData(data: unknown): data is TripData {
  if (typeof data !== "object" || data === null) {
    return false;
  }

  const candidate = data as Record<string, unknown>;

  if (
    !Array.isArray(candidate.members) ||
    !Array.isArray(candidate.expenses)
  ) {
    return false;
  }

  const validMembers = candidate.members.every(
    (member) =>
      typeof member.id === "string" &&
      typeof member.name === "string"
  );

  const validExpenses = candidate.expenses.every(
    (expense) =>
      typeof expense.id === "string" &&
      typeof expense.description === "string" &&
      typeof expense.amount === "number" &&
      Number.isInteger(expense.amount) &&
      typeof expense.paidBy === "string" &&
      typeof expense.date === "string" &&
      typeof expense.category === "string" &&
      typeof expense.split === "object" &&
      expense.split !== null
  );

  return validMembers && validExpenses;
}

let initialData: TripData = sampleData;

try {
  const savedData = localStorage.getItem("trip-splitter-data");

  if (savedData) {
    const parsedData: unknown = JSON.parse(savedData);

    if (isValidTripData(parsedData)) {
      initialData = parsedData;
    }
  }
} catch {
  initialData = sampleData;
}

store.dispatch(setInitialData(initialData));

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);
