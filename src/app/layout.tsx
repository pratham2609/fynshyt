import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "fynshyt",
  description: "fynshyt",
  applicationName: "fynshyt",
  authors: [{ name: "fynshyt" }],
  keywords: ["fynshyt"],
  openGraph: {
    title: "fynshyt",
    description: "fynshyt",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "fynshyt",
    description: "fynshyt",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
