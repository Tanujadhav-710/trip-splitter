import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { store } from "./app/store";
import App from "./App";
import "./index.css";
import sampleData from "./data/sample-data";
import { setInitialData } from "./features/expenses/expenseSlice";
import type { TripData } from "./types";


let initialData: TripData = sampleData;

try {
  const savedData = localStorage.getItem("trip-splitter-data");

  if (savedData) {
    const parsedData: unknown = JSON.parse(savedData);

    if (
      typeof parsedData === "object" &&
      parsedData !== null &&
      "members" in parsedData &&
      "expenses" in parsedData &&
      Array.isArray(parsedData.members) &&
      Array.isArray(parsedData.expenses)
    ) {
      initialData = parsedData as TripData;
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