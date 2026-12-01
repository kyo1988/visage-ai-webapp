export function sharingUnavailable(request: Request): Response {
  return new Response(
    request.method === "HEAD" ? null : "Diagnosis sharing is temporarily unavailable.",
    {
      status: 410,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "private, no-store, max-age=0",
        "CDN-Cache-Control": "no-store",
        "Vercel-CDN-Cache-Control": "no-store",
        "X-Robots-Tag": "noindex, noarchive",
        "Referrer-Policy": "no-referrer",
      },
    },
  );
}
