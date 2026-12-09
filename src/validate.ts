// Part 1: checking what clients send. Pure functions: no HTTP in this file.
// Both servers use these, so write them once, here.
import { CATEGORIES } from "./types.ts";
import type { Category, ExpenseDraft, ExpensePatch, Result } from "./types.ts";

// Given: every error message the API sends for bad input. Use these exact strings.
export const MESSAGES = {
  notObject: "Body must be a JSON object",
  amount: "amount must be a positive number with at most 2 decimal places",
  category: `category must be one of: ${CATEGORIES.join(", ")}`,
  note: "note must be a string of at most 100 characters",
  date: "date must be a real date like 2026-12-09",
  month: "month must look like 2026-12",
  emptyPatch: "Body must change at least one of: amount, category, note, date",
  limit: "limit must be a positive number with at most 2 decimal places",
} as const;

// Given: today's date as "YYYY-MM-DD".
export function today(): string {
  return new Date().toISOString().slice(0, 10);
}

// A number (not a string) above 0 with at most 2 decimal places.
// 12.35 is fine; 1.234 is not. Careful: 12.35 * 100 is not exactly 1235 in JavaScript.
export function isMoney(value: unknown): value is number {
  throw new Error("Not implemented");
}

// A "YYYY-MM-DD" string that is a real date: "2026-02-30" is not, "2028-02-29" is.
export function isRealDate(value: unknown): value is string {
  throw new Error("Not implemented");
}

// A "YYYY-MM" string with a month from 01 to 12.
export function isMonth(value: unknown): value is string {
  throw new Error("Not implemented");
}

// Check a POST body. See the table in instructions.md, Part 1.
// note is optional (default "", trimmed); date is optional (default today).
// Fields other than amount, category, note and date are ignored.
export function validateDraft(body: unknown, today: string): Result<ExpenseDraft> {
  throw new Error("Not implemented");
}

// Check a PATCH body: only the fields it contains, each checked like in
// validateDraft. Other fields are ignored. It must change at least one field.
export function validatePatch(body: unknown): Result<ExpensePatch> {
  throw new Error("Not implemented");
}

// Part 3: check a PUT /budgets body: { "limit": <money> }.
export function validateLimit(body: unknown): Result<number> {
  throw new Error("Not implemented");
}

// Part 3: a category from the path, or MESSAGES.category.
export function parseCategory(value: string): Result<Category> {
  throw new Error("Not implemented");
}
