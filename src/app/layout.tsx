import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Vionsys Global | Digital Transformation & Technology Solutions",
    template: "%s | Vionsys Global",
  },
  description: "Vionsys Global delivers cutting-edge digital transformation, custom software development, cloud solutions, and AI-powered innovations. Empowering businesses worldwide with scalable technology solutions.",
  keywords: [
    "digital transformation",
    "software development",
    "cloud solutions",
    "AI development",
    "web development",
    "mobile apps",
    "enterprise software",
    "technology consulting",
    "Vionsys Global",
  ],
  authors: [{ name: "Vionsys Global" }],
  creator: "Vionsys Global",
  publisher: "Vionsys Global",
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
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://vionsysglobal.com",
    siteName: "Vionsys Global",
    title: "Vionsys Global | Digital Transformation & Technology Solutions",
    description: "Empowering businesses worldwide with scalable technology solutions including custom software, cloud, AI, and digital transformation services.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Vionsys Global - Technology Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vionsys Global | Digital Transformation & Technology Solutions",
    description: "Empowering businesses worldwide with scalable technology solutions.",
    images: ["/og-image.jpg"],
    creator: "@vionsysglobal",
  },
  verification: {
    google: "google-site-verification-code",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}