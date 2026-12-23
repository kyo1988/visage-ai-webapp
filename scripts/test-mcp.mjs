// Checks a running site's public MCP server: MCP_BASE_URL=http://localhost:3000 node --test scripts/test-mcp.mjs
import assert from "node:assert/strict";
import { test } from "node:test";

const base = process.env.MCP_BASE_URL ?? "http://localhost:3000";
const post = (body, headers = {}) =>
  fetch(`${base}/mcp`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream", ...headers },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
const rpc = async (method, params) => (await post({ jsonrpc: "2.0", id: 1, method, params })).json();
const call = async (name, args) => (await rpc("tools/call", { name, arguments: args })).result;

test("it starts, and offers only read-only tools without login", async () => {
  const { result } = await rpc("initialize", { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "t", version: "1" } });
  assert.equal(result.protocolVersion, "2025-06-18");
  assert.equal((await rpc("initialize", { protocolVersion: "1999-01-01" })).result.protocolVersion, "2025-11-25");
  assert.equal((await post({ jsonrpc: "2.0", method: "notifications/initialized" })).status, 202);
  const { tools } = (await rpc("tools/list")).result;
  assert.deepEqual(tools.map((t) => t.name), ["explain_readings", "check_photo_differences", "explain_comparison_status"]);
  for (const tool of tools) {
    assert.equal(tool.annotations.readOnlyHint, true);
    assert.equal(tool.annotations.destructiveHint, false);
    assert.equal(tool.annotations.openWorldHint, false);
    assert.deepEqual(tool.securitySchemes, [{ type: "noauth" }]);
    // Nothing a person could type fits: every input is a choice from a list.
    assert.equal(tool.inputSchema.additionalProperties, false);
    for (const input of Object.values(tool.inputSchema.properties)) assert.ok((input.items ?? input).enum.length);
  }
});

test("the answers follow the test results and the app's rule", async () => {
  const dark = (await call("check_photo_differences", { differences: ["darker"] })).structuredContent;
  const by = Object.fromEntries(dark.readings.map((r) => [r.id, r]));
  assert.equal(by.texture.could_move, "a lot");
  assert.match(by.texture.effects[0].effect, /higher/);
  assert.equal(by.brightness.could_move, "little");
  assert.equal(by.lip_line.could_move, "not measured");
  const all = (await call("explain_readings", {})).structuredContent;
  assert.equal(all.readings.length, 5);
  for (const status of ["no_earlier_result", "earlier_results_not_loaded", "quality_not_comparable", "measured_differently", "unknown"]) {
    assert.equal((await call("explain_comparison_status", { status })).structuredContent.can_compare, false);
  }
  assert.equal((await call("explain_comparison_status", { status: "comparable" })).structuredContent.can_compare, true);
});

test("anything personal or unexpected is refused, and not repeated back", async () => {
  for (const [name, args] of [
    ["explain_readings", { readings: ["texture"], value: 64 }],
    ["explain_readings", { readings: ["secret-name"] }],
    ["explain_readings", { readings: ["texture", "texture"] }],
    ["explain_readings", { constructor: "secret-name" }],
    ["check_photo_differences", {}],
    ["check_photo_differences", { differences: [] }],
    ["check_photo_differences", { differences: "darker" }],
    ["explain_comparison_status", { status: "__proto__" }],
    ["explain_comparison_status", { status: null }],
    ["explain_comparison_status", ["comparable"]],
  ]) {
    const result = await call(name, args);
    assert.equal(result.isError, true, JSON.stringify(args));
    assert.doesNotMatch(JSON.stringify(result), /secret-name/);
  }
  assert.equal((await rpc("tools/call", { name: "nope" })).error.code, -32602);
  assert.equal((await rpc("resources/list")).error.code, -32601);
});

test("bad requests stop early", async () => {
  assert.equal((await post("{")).status, 400);
  assert.equal((await post([])).status, 400);
  assert.equal((await post("null")).status, 400);
  assert.equal((await post(JSON.stringify({ jsonrpc: "2.0", id: 1, method: "ping", x: "a".repeat(20000) }))).status, 413);
  assert.equal((await post({ jsonrpc: "2.0", id: 1, method: "ping" }, { "Content-Type": "text/plain" })).status, 415);
  assert.equal((await post({ jsonrpc: "2.0", id: 1, method: "ping" }, { "MCP-Protocol-Version": "1999-01-01" })).status, 400);
  assert.equal((await fetch(`${base}/mcp`)).status, 405);
  assert.equal((await fetch(`${base}/mcp`, { method: "OPTIONS" })).status, 204);
});
