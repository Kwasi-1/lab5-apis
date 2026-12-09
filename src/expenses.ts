// Part 1: pure functions the routes call. No HTTP in this file.
import type { Category, Expense, ExpensePatch } from "./types.ts";

// The expense whose id matches idText, the id as it comes from the URL.
// idText must be digits only: "2" matches id 2, but "2.0", "abc" and "" match nothing.
export function findExpense(expenses: readonly Expense[], idText: string): Expense | undefined {
  throw new Error("Not implemented");
}

// A new array where the expense with this id has the patch applied.
// The id never changes. The input is not changed.
export function updateExpense(
  expenses: readonly Expense[],
  id: number,
  patch: ExpensePatch,
): Expense[] {
  throw new Error("Not implemented");
}

// A new array with only the expenses that match every filter given.
// A filter that is undefined is not applied. Use filterByMonth from logic.ts.
export function filterExpenses(
  expenses: readonly Expense[],
  filters: { category?: Category | undefined; month?: string | undefined },
): Expense[] {
  throw new Error("Not implemented");
}
