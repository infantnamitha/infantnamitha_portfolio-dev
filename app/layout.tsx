import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Infant Namitha A — Full Stack Python Developer & Software Trainer",
  description: "Portfolio of Infant Namitha A — Software Trainer and Full Stack Python Developer.",
  keywords: ["Full Stack Python", "Django", "Flask", "Software Trainer", "Chennai"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">{children}</body>
    </html>
  );
}
