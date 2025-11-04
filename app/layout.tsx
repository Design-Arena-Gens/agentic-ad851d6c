import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Income Flywheel Portfolio - $2.5M Strategy",
  description: "Comprehensive portfolio analysis with income flywheel strategy, backtesting, and projections",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
