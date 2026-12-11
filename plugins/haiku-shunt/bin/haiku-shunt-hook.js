#!/usr/bin/env node
/**
 * Hook entrypoint for Claude Code PreToolUse and Cursor preToolUse /
 * beforeReadFile / beforeShellExecution. Reads JSON from stdin, writes JSON to stdout.
 */
import { readStdin, writeHookResponse, handleHookEvent } from "../lib/hooks.js";

try {
  const event = await readStdin();
  const response = handleHookEvent(event);
  writeHookResponse(response);
  process.exit(0);
} catch (err) {
  // Never brick the agent on hook errors. Exit code 1 with no output is a
  // non-blocking error in Claude Code and Cursor, and it approves nothing.
  console.error(`[haiku-shunt] hook error: ${err.message}`);
  process.exit(1);
}
