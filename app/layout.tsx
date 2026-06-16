import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Workstation Ergonomics Assessment",
  description: "A guided checklist for assessing a physical desk workstation setup.",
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
