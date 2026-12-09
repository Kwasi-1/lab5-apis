// Part 2: the same API with Express. Do not import http-server.ts here.
import type { Express } from "express";
import type { AppOptions } from "./types.ts";

// Return an Express app that answers exactly like createHttpApp, using
// express.json(), the cors package, your middleware and your routers.
// Do not call listen() here: index.ts and the tests do.
// In Part 3, mount the budgets router too, using options.budgetsFile.
export function createExpressApp(options: AppOptions = {}): Express {
  throw new Error("Not implemented");
}
