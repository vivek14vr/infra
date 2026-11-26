import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nestora — Find a place for what comes next",
  description: "A polished real-estate discovery demo for Noida and the Delhi NCR.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
