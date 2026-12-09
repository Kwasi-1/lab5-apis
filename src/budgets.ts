// Part 3: pure functions for budgets. No HTTP in this file.
import type { Budget, BudgetStatus, Category, Expense } from "./types.ts";

// A new array with budget added, or replacing the one for the same category,
// sorted in the order of CATEGORIES.
export function upsertBudget(budgets: readonly Budget[], budget: Budget): Budget[] {
  throw new Error("Not implemented");
}

// A new array without the budget for category.
export function removeBudget(budgets: readonly Budget[], category: Category): Budget[] {
  throw new Error("Not implemented");
}

// One BudgetStatus per budget, in the order of CATEGORIES, for month ("YYYY-MM"):
// spent is that category's total that month, remaining is limit - spent
// rounded to 2 decimal places (it can be negative), and overBudget is spent > limit.
export function budgetStatus(
  expenses: readonly Expense[],
  budgets: readonly Budget[],
  month: string,
): BudgetStatus[] {
  throw new Error("Not implemented");
}
