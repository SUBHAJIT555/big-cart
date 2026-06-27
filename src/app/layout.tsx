import type { Metadata } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import { rootMetadata } from "@/config/seo";

const schibstedGrotesk = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-schibsted-grotesk",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = rootMetadata;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${schibstedGrotesk.variable} dark`}
      suppressHydrationWarning
    >
      <body className={schibstedGrotesk.className}>{children}</body>
    </html>
  );
}
