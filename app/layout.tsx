import type { Metadata, Viewport } from "next";
import { Providers } from "@/components/Providers";
import "./globals.css";

export const viewport: Viewport = {
    themeColor: "#000000",
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
};

export const metadata: Metadata = {
    title: "SpotterAI",
    description: "AI-Driven Gym Companion",
    manifest: "/manifest.json",
    icons: {
        icon: "/favicon.png",
        apple: "/icon.png",
    },
    appleWebApp: {
        capable: true,
        statusBarStyle: "black-translucent",
        title: "SpotterAI",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className="antialiased min-h-screen flex flex-col selection:bg-[var(--color-brand-primary)]/30">
                <Providers>
                    {children}
                </Providers>
            </body>
        </html>
    );
}
