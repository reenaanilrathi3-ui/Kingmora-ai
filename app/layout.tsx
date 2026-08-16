import "./globals.css";

export const metadata = {
  title: "Kingmora AI",
  description: "AI Cinematic Video Generator",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
