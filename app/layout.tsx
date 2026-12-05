import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yonas Dessie | Full-Stack Developer",
  description: "Full-stack developer portfolio for Yonas Dessie.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
