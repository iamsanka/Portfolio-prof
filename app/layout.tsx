import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "./components/Navbar";
import ScrollProgress from "./components/ScrollProgress";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sanka De Silva | Full Stack Developer",
  description: "Portfolio website of Sanka De Silva",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} text-textMain`}>
        <ScrollProgress />
        <Navbar />
        {/* pt-20 removed — each section handles its own top spacing */}
        <main>{children}</main>
      </body>
    </html>
  );
}