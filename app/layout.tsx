import type { Metadata } from "next";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/ui/SmoothScrollProvider";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { Navbar } from "@/components/ui/Navbar";
import { TelemetryHUD } from "@/components/ui/TelemetryHUD";
import { ThemeProvider } from "@/components/ui/ThemeProvider";

export const metadata: Metadata = {
  title: "Henok Mekonnen Berhe — Full Stack Developer",
  description:
    "Portfolio of Henok Mekonnen Berhe, a passionate Full Stack Developer specializing in React, Next.js, and Spring Boot. Building exceptional digital products.",
  keywords: [
    "Full Stack Developer",
    "React",
    "Next.js",
    "Spring Boot",
    "TypeScript",
    "Portfolio",
  ],
  authors: [{ name: "Henok Mekonnen Berhe" }],
  openGraph: {
    title: "Henok Mekonnen Berhe — Full Stack Developer",
    description: "Building exceptional digital products.",
    type: "website",
    url: "https://henockm.dev",
  },
  twitter: {
    card: "summary_large_image",
    title: "Henok Mekonnen Berhe — Full Stack Developer",
    description: "Building exceptional digital products.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          {/* Background layers */}
          <div className="grid-bg" aria-hidden="true" />
          <div className="noise" aria-hidden="true" />

          {/* Midnight Cyber ambient light */}
          <div
            className="glow-orb"
            style={{
              width: "600px",
              height: "600px",
              top: "-200px",
              left: "-100px",
              background: "rgba(59, 130, 246, 0.12)",
            }}
            aria-hidden="true"
          />
          <div
            className="glow-orb"
            style={{
              width: "550px",
              height: "550px",
              top: "8%",
              right: "-150px",
              background: "rgba(139, 92, 246, 0.14)",
            }}
            aria-hidden="true"
          />
          <div
            className="glow-orb"
            style={{
              width: "400px",
              height: "400px",
              top: "45%",
              left: "-150px",
              background: "rgba(59, 130, 246, 0.06)",
            }}
            aria-hidden="true"
          />

          {/* Core UI */}
          <SmoothScrollProvider />
          <ScrollProgress />
          <Navbar />
          <TelemetryHUD />

          {/* Page Content */}
          <main className="relative z-10">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
