import "../globals.css";
import type { Metadata } from "next";

// No analytics on this page, and it is not for search results.
export const metadata: Metadata = {
  title: "Add products to My Routine — Visage AI",
  description: "Take a product list from your chat to the Visage AI app on iPhone.",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function AddLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
