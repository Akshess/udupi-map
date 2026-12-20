import type { Metadata } from "next";
import Navbar from "../components/layout/NavBar";
import Footer from "../components/layout/Footer";
import { AuthProvider } from "@/features/auth/components/AuthProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Go Udupi",
    template: "%s | Go Udupi",
  },
  description:
    "Discover Udupi through interactive maps, transportation, history, local businesses, and AI assistance.",
  metadataBase: new URL("https://go-udupi.vercel.app"),
  openGraph: {
    siteName: "Go Udupi",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-white text-gray-900 antialiased">
        <AuthProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
