// Part 2: your Express middleware.
import type { ErrorRequestHandler, RequestHandler } from "express";

// Log every request when its response finishes, for example:
// GET /expenses?month=2026-12 200 4ms
// Hint: res.on("finish", ...) runs after the response is sent.
export const logRequests: RequestHandler = (req, res, next) => {
  throw new Error("Not implemented");
};

// 405 { "error": "Method not allowed" }. Use it with .all() on a route.
export const methodNotAllowed: RequestHandler = (req, res) => {
  throw new Error("Not implemented");
};

// 404 { "error": "Route not found" }, for any request no route answered.
export const notFound: RequestHandler = (req, res) => {
  throw new Error("Not implemented");
};

// The error handler. Broken JSON from express.json() gives 400
// { "error": "Body must be valid JSON" } (the error's type is "entity.parse.failed").
// Anything else: log it with console.error and answer 500 { "error": "Something went wrong" }.
export const handleErrors: ErrorRequestHandler = (err, req, res, next) => {
  throw new Error("Not implemented");
};
