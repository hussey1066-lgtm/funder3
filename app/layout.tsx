import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Funder",
  description: "Funder Platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="h-screen w-screen bg-[#0a0a0a] text-white overflow-hidden">

        {/* HEADER — NOT FIXED */}
        <header className="w-full py-3 px-6 border-b border-white/10 bg-[#0a0a0a]">
          <h1 className="text-xl font-semibold tracking-wide">
            Funder Platform
          </h1>
        </header>

        {/* MAIN — NO PADDING, NO MARGIN, NO OFFSET */}
        <main className="w-full h-[calc(100vh-56px)] m-0 p-0 overflow-hidden">
          {children}
        </main>

      </body>
    </html>
  );
}
