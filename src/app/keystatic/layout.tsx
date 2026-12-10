import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cmsAvailable } from "@/lib/cms-guard";
import KeystaticApp from "./keystatic-app";

export const metadata: Metadata = { title: "Content editor | Avid Partners", robots: { index: false, follow: false } };

export default function Layout() {
  if (!cmsAvailable()) notFound();
  return (
    <html lang="en">
      <body>
        <KeystaticApp />
      </body>
    </html>
  );
}
