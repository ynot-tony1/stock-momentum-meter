import type { Metadata } from "next";
import { APP_CONTENT } from "@/lib/momentum";
import "./globals.css";

export const metadata: Metadata = {
  title: APP_CONTENT.metaTitle,
  description: APP_CONTENT.metaDescription,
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