import { PROTOCOL_VERSIONS, reply } from "@/app/lib/mcp";

// Public and read-only, so any origin may call it. See app/lib/mcp.ts.
export const dynamic = "force-dynamic";
export const maxDuration = 5;

const MAX_BODY = 16 * 1024;
const HEADERS = {
  "Cache-Control": "no-store",
  "X-Robots-Tag": "noindex",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, MCP-Protocol-Version, Mcp-Session-Id",
};

const refuse = (status: number, message: string, code = -32600) =>
  Response.json({ jsonrpc: "2.0", id: null, error: { code, message } }, { status, headers: HEADERS });

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return refuse(415, "Send JSON");
  }
  const version = request.headers.get("mcp-protocol-version");
  if (version && !PROTOCOL_VERSIONS.includes(version)) return refuse(400, "Unsupported protocol version");
  if (Number(request.headers.get("content-length")) > MAX_BODY) return refuse(413, "Too large");
  const body = await request.text();
  if (body.length > MAX_BODY) return refuse(413, "Too large");

  let message: unknown;
  try {
    message = JSON.parse(body);
  } catch {
    return refuse(400, "Not valid JSON", -32700);
  }
  const answer = reply(message);
  if (!answer) return new Response(null, { status: 202, headers: HEADERS });
  return Response.json(answer, {
    status: "error" in answer && answer.id === null ? 400 : 200,
    headers: HEADERS,
  });
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: HEADERS });
}

// No event stream and no session to end.
const notAllowed = () =>
  Response.json(
    { jsonrpc: "2.0", id: null, error: { code: -32000, message: "Use POST" } },
    { status: 405, headers: { ...HEADERS, Allow: "POST, OPTIONS" } },
  );
export const GET = notAllowed;
export const DELETE = notAllowed;
