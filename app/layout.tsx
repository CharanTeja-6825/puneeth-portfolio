import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: {
    default: "Koduru Puneeth Kumar Reddy | Portfolio",
    template: "%s | Koduru Puneeth Kumar Reddy",
  },
  description:
    "Portfolio of Koduru Puneeth Kumar Reddy, a Computer Science student specializing in Data Science, AI, and full-stack engineering.",
  keywords: [
    "Puneeth Kumar Reddy",
    "Data Science Portfolio",
    "AI Engineer",
    "Computer Science Student",
    "Python",
    "Machine Learning",
    "Full-Stack Developer",
  ],
  openGraph: {
    title: "Koduru Puneeth Kumar Reddy",
    description:
      "Computer Science and Data Science portfolio focused on AI, machine learning, and web systems.",
    type: "website",
    url: "https://example.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "Koduru Puneeth Kumar Reddy",
    description:
      "Computer Science and Data Science portfolio focused on AI, machine learning, and web systems.",
  },
};

export const viewport: Viewport = {
  themeColor: "#071018",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background text-foreground">{children}</body>
    </html>
  );
}
