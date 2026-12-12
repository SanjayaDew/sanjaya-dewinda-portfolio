
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sanjaya Dewinda | Software Developer",
  description:
    "Portfolio of Sanjaya Dewinda — Software Developer and UI/UX Designer passionate about building creative digital experiences.",
  keywords: [
    "Sanjaya Dewinda",
    "Software Developer",
    "Frontend Developer",
    "Full Stack Developer",
    "UI UX Designer",
    "Next.js",
    "React",
  ],
  authors: [{ name: "Sanjaya Dewinda" }],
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
