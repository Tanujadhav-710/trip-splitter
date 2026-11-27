import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Expense, TripData } from "../../types";

const initialState: TripData = {
  members: [],
  expenses: []
};

const expenseSlice = createSlice({
  name: "expenses",
  initialState,
  reducers: {
    setInitialData: (
      state,
      action: PayloadAction<TripData>
    ) => {
      state.members = action.payload.members;
      state.expenses = action.payload.expenses;
    },

    addExpense: (
      state,
      action: PayloadAction<Expense>
    ) => {
      state.expenses.push(action.payload);
    },

    deleteExpense: (
      state,
      action: PayloadAction<string>
    ) => {
      state.expenses = state.expenses.filter(
        (expense) => expense.id !== action.payload
      );
    }
  }
});

export const {
  setInitialData,
  addExpense,
  deleteExpense
} = expenseSlice.actions;

export default expenseSlice.reducer;