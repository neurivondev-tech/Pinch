import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pinch — Your money. Your progress.",
  description: "A smarter way to learn, plan, and make progress with money."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
