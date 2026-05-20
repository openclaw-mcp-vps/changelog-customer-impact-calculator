import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Changelog Customer Impact Calculator",
  description: "Calculate which customers are affected by each changelog entry. Built for product managers and customer success teams at B2B SaaS."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="0c9ddaf2-1d0a-48df-a2d1-8b5b3d4be1ef"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
