import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Xpocareers",
  description: "Career guidance platform powered by Sanity CMS."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
