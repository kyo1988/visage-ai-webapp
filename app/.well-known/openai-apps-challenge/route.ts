// Proves to OpenAI that this domain is ours. The token is shown in their
// portal, is meant to be public, and is set as OPENAI_APPS_CHALLENGE in Vercel.
export const dynamic = "force-dynamic";

export function GET() {
  const token = process.env.OPENAI_APPS_CHALLENGE?.trim();
  return new Response(token || "Not found", {
    status: token ? 200 : 404,
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}
