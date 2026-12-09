// Part 1: small helpers for node:http.
import type { IncomingMessage, ServerResponse } from "node:http";

// Given: the only origin allowed to call the API: the React app in Week 10.
export const ALLOWED_ORIGIN = "http://localhost:5173";

// Send data as JSON with this status and the header
// Content-Type: application/json; charset=utf-8.
export function sendJson(res: ServerResponse, status: number, data: unknown): void {
  throw new Error("Not implemented");
}

// Read the whole request body with for await, and parse it as JSON.
// If the JSON is broken (or the body is empty), throw an error that your
// server turns into 400 { "error": "Body must be valid JSON" }.
export async function readBody(req: IncomingMessage): Promise<unknown> {
  throw new Error("Not implemented");
}

// Set the three CORS headers on res. See instructions.md, "CORS".
export function addCors(res: ServerResponse): void {
  throw new Error("Not implemented");
}
