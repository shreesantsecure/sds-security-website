import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@/styles/globals.css";
import { Providers } from "@/lib/providers";
import MaintenancePage from "@/components/MaintenancePage";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    display: "swap",
});

export const metadata: Metadata = {
    title: {
        default: "SDS Security | Sreesecure Design Solutions Pvt. Ltd.",
        template: "%s | SDS Security",
    },
    description:
        "Sreesecure Design Solutions Pvt. Ltd. — Comprehensive security solutions including electronic security, cyber security, and manpower security.",
    keywords: [
        "SDS Security",
        "Sreesecure Design Solutions",
        "electronic security",
        "cyber security",
        "manpower security",
        "AMC services",
        "CCTV",
        "access control",
        "security systems India",
    ],
    authors: [{ name: "Sreesecure Design Solutions Pvt. Ltd." }],
    creator: "Sreesecure Design Solutions Pvt. Ltd.",
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
    openGraph: {
        type: "website",
        locale: "en_IN",
        url: process.env.NEXT_PUBLIC_SITE_URL,
        siteName: "SDS Security",
    },
    robots: {
        index: true,
        follow: true,
    },
};

// ─── Maintenance mode gate ────────────────────────────────────────────────────
// When NEXT_PUBLIC_SITE_DISABLED=true in .env.local the entire site is replaced
// by a plain "site disabled" screen.  No visitor can reach any other page.
//
// To re-enable the site:
//   1. Open .env.local
//   2. Change  NEXT_PUBLIC_SITE_DISABLED=true  →  NEXT_PUBLIC_SITE_DISABLED=false
//   3. Restart the dev server  (or redeploy in production).
// ─────────────────────────────────────────────────────────────────────────────
const SITE_DISABLED = process.env.NEXT_PUBLIC_SITE_DISABLED === "true";

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    // Show maintenance screen to everyone when flag is active
    if (SITE_DISABLED) {
        return <MaintenancePage />;
    }

    return (
        <html lang="en" suppressHydrationWarning>
            <body className={`${inter.variable} antialiased`}>
                <Providers>
                    {children}
                </Providers>
            </body>
        </html>
    );
}
