import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Unbounded, Outfit } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "PG Buddy - Find Your Perfect PG Accommodation",
    template: "%s | PG Buddy",
  },
  description: "Discover verified PG accommodations near your college or workplace. Compare prices, read reviews, and book your ideal paying guest in minutes.",
  keywords: ["PG", "paying guest", "accommodation", "student housing", "hostel", "rooms", "bangalore", "delhi", "mumbai"],
  authors: [{ name: "PG Buddy Team" }],
  creator: "PG Buddy",
  publisher: "PG Buddy",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://pg-buddy.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "PG Buddy - Find Your Perfect PG Accommodation",
    description: "Discover verified PG accommodations near your college or workplace.",
    url: "https://pg-buddy.com",
    siteName: "PG Buddy",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "PG Buddy - Find Your Perfect PG",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PG Buddy - Find Your Perfect PG Accommodation",
    description: "Discover verified PG accommodations near your college or workplace.",
    images: ["/twitter-image.jpg"],
    creator: "@pgbuddy",
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
  },
  themeColor: "#2563eb",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${jakarta.variable} ${unbounded.variable} ${outfit.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
