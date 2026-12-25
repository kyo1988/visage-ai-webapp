import "@/app/globals.css";
import VercelMarketingAnalytics from "@/components/analytics/VercelMarketingAnalytics";

/**
 * The outer <html> of a page. Each part of the site (/app, /learn, /ja and /en)
 * is its own root layout, so a page has one <html> and it names the right
 * language, and no page has to be built on each request to know it.
 */
export default function RootDocument({
  lang,
  children,
}: {
  lang: "en" | "ja";
  children: React.ReactNode;
}) {
  return (
    <html lang={lang}>
      <body>
        {children}
        <VercelMarketingAnalytics deploymentIsProduction={process.env.VERCEL_ENV === "production"} />
      </body>
    </html>
  );
}
