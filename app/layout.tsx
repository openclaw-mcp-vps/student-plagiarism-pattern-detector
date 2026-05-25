import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PlagiaGuard – Detect Subtle Plagiarism Patterns",
  description: "Advanced plagiarism detection focusing on paraphrasing and AI-generated content for educators and institutions."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="768b700c-7fed-4676-b8a6-e26ba87c6950"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
