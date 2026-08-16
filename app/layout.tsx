import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kingmora AI — Cinematic AI Video Generator",
  description:
    "Kingmora AI transforms your ideas and scripts into cinematic videos.",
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
