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
  authors: [{ name: "Abdullah" }],
  creator: "Abdullah",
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
  colorScheme: "light dark",
  width: "device-width",
  initialScale: 1,
};

const THEME_INIT_SCRIPT = `
(function () {
  try {
    var stored = localStorage.getItem("color-scheme");
    if (stored === "light" || stored === "dark") {
      var meta = document.querySelector('meta[name="color-scheme"]');
      if (meta) meta.setAttribute("content", stored);
      if (stored === "dark") document.documentElement.classList.add("dark");
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--bg-page)] text-[var(--text-primary)] font-sans transition-colors duration-200">
        {children}
      </body>
    </html>
  );
}
