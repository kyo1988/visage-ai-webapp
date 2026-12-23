import type { Metadata } from "next";
import "./globals.css";
import VercelMarketingAnalytics from "@/components/analytics/VercelMarketingAnalytics";

const base =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.visageaiconsulting.com";

export const metadata: Metadata = {
  title: "Visage AI",
  description: "See how your skin looks in one photo, in five plain readings.",
  metadataBase: new URL(base),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <VercelMarketingAnalytics deploymentIsProduction={process.env.VERCEL_ENV === "production"} />
      </body>
    </html>
  );
}
