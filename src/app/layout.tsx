import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import "./globals.css";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tezo Gogaladze — Full-stack Mobile and Web Developer",
  description:
    "Full-stack mobile and web developer specializing in Flutter, Firebase, Supabase, and Node.js—building scalable apps, real-time systems, and operational tooling.",
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      // ?v=2 makes browsers drop the cached pre-redesign icon at the same path.
      { url: "/favicon.png?v=2", type: "image/png" },
      { url: "/favicon-32x32.png?v=2", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png?v=2", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png?v=2", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistMono.variable} antialiased`}>
      <body className="relative bg-background font-mono text-foreground">
        {children}
      </body>
    </html>
  );
}
