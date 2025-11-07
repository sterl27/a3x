import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Musaix Multi-Model Chat",
  description: "Chat with Claude, GPT-4, and Gemini",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">{children}</body>
    </html>
  );
}
