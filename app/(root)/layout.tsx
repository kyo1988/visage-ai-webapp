import type { Metadata } from "next";
import RootDocument from "@/components/layout/RootDocument";

// "/" is redirected before this page is reached (see middleware.ts).
export const metadata: Metadata = { title: "Visage AI: Skin Advisor", robots: { index: false } };

export default function RootPickerLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="en">{children}</RootDocument>;
}
