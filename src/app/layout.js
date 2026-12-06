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

export const metadata = {
  metadataBase: new URL("https://habitflow-kappa-sable.vercel.app"),
  title: {
    default: "HabitFlow — Build Better Habits Every Day",
    template: "%s | HabitFlow",
  },
  description:
    "A modern, interactive habit tracker to help you build consistency, track your daily progress, and maintain your streaks effortlessly.",
  keywords: [
    "habit tracker",
    "daily habits",
    "productivity app",
    "streak tracker",
    "HabitFlow",
    "goal tracking",
  ],
  authors: [{ name: "Your Name" }],
  creator: "Your Name",
  openGraph: {
    title: "HabitFlow — Build Better Habits Every Day",
    description:
      "Track your daily habits, build streaks, and achieve your goals with HabitFlow.",
    url: "https://habitflow-kappa-sable.vercel.app",
    siteName: "HabitFlow",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "HabitFlow Dashboard Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "HabitFlow — Build Better Habits Every Day",
    description:
      "Track your daily habits, build streaks, and achieve your goals with HabitFlow.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  themeColor: "#6366F1",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
