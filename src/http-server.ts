// Part 1: the API with node:http only. No Express in this file.
import type { Server } from "node:http";
import type { AppOptions } from "./types.ts";

// Return a server made with createServer that answers every route in
// instructions.md. Do not call listen() here: index-http.ts and the tests do.
// Read and write expenses in options.expensesFile, or dataFile() when it is not given.
export function createHttpApp(options: AppOptions = {}): Server {
  throw new Error("Not implemented");
}
