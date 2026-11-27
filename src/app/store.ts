
import { configureStore } from "@reduxjs/toolkit";
import expenseReducer from "../features/expenses/expenseSlice";

export const store = configureStore({
  reducer: {
    expenses: expenseReducer,
  },
});

// Save the latest Redux state whenever it changes.
store.subscribe(() => {
  const state = store.getState();

  localStorage.setItem(
    "trip-splitter-data",
    JSON.stringify(state.expenses)
  );
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
