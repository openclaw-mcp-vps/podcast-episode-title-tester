import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Podcast Episode Title Tester – Test Titles for Maximum Downloads",
  description: "A/B test your podcast episode titles across platforms to find which ones drive more downloads. Statistical analysis, dashboard, and clear winner recommendations."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="17951414-4104-4ea3-8344-4952f44d9502"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
