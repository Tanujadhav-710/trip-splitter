
export type Category =
  | "Food"
  | "Travel"
  | "Stay"
  | "Activities"
  | "Other";

export interface Member {
  id: string;
  name: string;
}

export type Split =
  | {
      type: "equal";
      memberIds: string[];
    }
  | {
      type: "exact";
      shares: Record<string, number>;
    }
  | {
      type: "percent";
      shares: Record<string, number>;
    };

export interface Expense {
  id: string;
  description: string;
  amount: number;
  paidBy: string;
  date: string;
  category: Category;
  split: Split;
}

export interface TripData {
  members: Member[];
  expenses: Expense[];
}
