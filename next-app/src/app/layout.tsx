import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/lib/context";
import Sidebar from "@/components/Sidebar";
import BottomNav from "@/components/BottomNav";
import Toast from "@/components/Toast";
import TopBar from "@/components/TopBar";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Fresh Market — Local Market, Fresh Finds",
  description: "Shop fresh produce, eggs, honey & more from local market vendors. Order ahead and pick up at your farmers market.",
  manifest: "/manifest.json",
  icons: { icon: "/jrt-logo.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <head>
        <meta name="theme-color" content="#b91c1c" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <link rel="apple-touch-icon" href="/jrt-logo.png" />
      </head>
      <body className="min-h-screen bg-[var(--bg)]">
        <AppProvider>
          <div className="flex min-h-screen">
            <Sidebar />
            <main className="flex-1 min-h-screen md:ml-[260px] pb-16 md:pb-0">
              <TopBar />
              <div className="px-4 py-4 md:px-6 md:py-6 max-w-[900px] mx-auto">
                {children}
              </div>
            </main>
            <BottomNav />
            <Toast />
          </div>
        </AppProvider>
      </body>
    </html>
  );
}