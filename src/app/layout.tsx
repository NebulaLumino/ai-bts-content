import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI BTS Content Planner",
  description: "Plan behind-the-scenes content",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
