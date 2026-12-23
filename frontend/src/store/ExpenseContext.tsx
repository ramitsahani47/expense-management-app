import React, { createContext, useContext, useState, ReactNode } from "react";
import { Expense } from "../types/expense";

interface ExpenseContextType {
  expenses: Expense[];
  addExpense: (expense: Omit<Expense, "id">) => void;
  deleteExpense: (id: string) => void;
  totalExpenses: number;
}

const ExpenseContext = createContext<ExpenseContextType | undefined>(undefined);

const initialExpenses: Expense[] = [
  {
    id: "1",
    title: "Pizza Night",
    amount: 500,
    category: "Food",
  },
  {
    id: "2",
    title: "Uber to Office",
    amount: 200,
    category: "Travel",
  },
  {
    id: "3",
    title: "Cinema Ticket",
    amount: 300,
    category: "Entertainment",
  },
];

export function ExpenseProvider({ children }: { children: ReactNode }) {
  const [expenses, setExpenses] = useState<Expense[]>(initialExpenses);

  const addExpense = (newExpense: Omit<Expense, "id">) => {
    const expenseWithId: Expense = {
      ...newExpense,
      id: Date.now().toString(),
    };
    setExpenses((prev) => [expenseWithId, ...prev]);
  };

  const deleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((exp) => exp.id !== id));
  };

  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <ExpenseContext.Provider
      value={{ expenses, addExpense, deleteExpense, totalExpenses }}
    >
      {children}
    </ExpenseContext.Provider>
  );
}

export function useExpenses() {
  const context = useContext(ExpenseContext);
  if (!context) {
    throw new Error("useExpenses must be used within an ExpenseProvider");
  }
  return context;
}
