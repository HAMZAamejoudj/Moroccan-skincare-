import type { Metadata } from "next";
import localFont from "next/font/local";
import { ORG_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

// Self-hosted variable fonts (SIL OFL): no build-time dependency on Google Fonts,
// identical output on the developer machine, CI and cPanel static hosting.
const inter = localFont({
  src: "./fonts/inter-latin-var.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});
const notoArabic = localFont({
  src: "./fonts/noto-sans-arabic-var.woff2",
  weight: "100 900",
  variable: "--font-arabic",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    authors: [{ name: ORG_NAME }],
    openGraph: {
        siteName: ORG_NAME,
    },
    icons: {
        icon: [
            { url: "/assets/favicon/favicon.ico", sizes: "any" },
            { url: "/assets/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
            { url: "/assets/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        ],
        apple: [
            { url: "/assets/favicon/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
        ],
        other: [
            { url: "/assets/favicon/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
            { url: "/assets/favicon/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
        ],
    },
    manifest: "/assets/favicon/site.webmanifest",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <meta charSet="utf-8" />
            </head>
            <body className={`${inter.variable} ${notoArabic.variable} font-sans antialiased overflow-x-hidden`}>
                <TooltipProvider>
                    {children}
                    <Toaster />
                    <Sonner />
                </TooltipProvider>
            </body>
        </html>
    );
}
