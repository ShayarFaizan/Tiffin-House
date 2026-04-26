import type { Metadata } from "next";
import "./globals.css";
import BottomNav from "@/components/layout/BottomNav";

export const metadata: Metadata = {
  title: "TiffinHouse | Homemade Meals",
  description:
    "Fresh, hygienic and delicious meals delivered to your doorstep.",
};

import { SidebarProvider } from "@/context/SidebarContext";
import SidebarWrapper from "@/components/layout/SidebarWrapper";
import { Suspense } from "react";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className="antialiased"
        style={{ background: "#E8E8E8" }}
        suppressHydrationWarning
      >
        <SidebarProvider>
          {/* White mobile card container — matches reference design */}
          <div
            className="max-w-md mx-auto min-h-screen relative overflow-x-hidden flex flex-col pb-24"
            style={{ background: "#F8F8F8", boxShadow: "0 0 40px rgba(0,0,0,0.12)" }}
          >
            {children}
            <Suspense fallback={<div className="h-20 bg-white" />}>
              <BottomNav />
            </Suspense>
            <SidebarWrapper />
          </div>
        </SidebarProvider>
      </body>
    </html>
  );
}
