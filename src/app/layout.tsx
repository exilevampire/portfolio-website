import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Personal Developer Portfolio",
  openGraph: {
    type: "website",
    title: "Portfolio",
    description: "Personal Developer Portfolio",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" className="scroll-smooth">
      <body className="bg-gray-950 text-gray-100 antialiased">
        {children}
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
