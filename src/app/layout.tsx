import type { Metadata, Viewport } from "next";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { NavigationProgress } from "@/components/ui/NavigationProgress";
import { getSiteBaseUrl } from "@/lib/blogApi";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteBaseUrl()),
  title: {
    default: "Vionsys Global | Website Design Agency for Bold Brands & Digital Growth",
    template: "%s | Vionsys Global",
  },
  description:
    "Vionsys Global is a premier website design and digital strategy agency with over 7 years of experience. We create powerful, SEO-optimized websites and branding solutions that drive real business results.",
  keywords: [
    "website design agency",
    "Vionsys Global",
    "branding agency",
    "digital marketing",
    "SEO services",
    "website Development",
    "custom software",
    "enterprise web design",
  ],
  authors: [{ name: "Vionsys Global" }],
  creator: "Vionsys Global",
  publisher: "Vionsys Global",
  openGraph: {

    type: "website",
    locale: "en_US",
    url: "https://vionsysglobal.com",
    siteName: "Vionsys Global",
    title: "Vionsys Global | Website Design Agency for Bold Brands & Digital Growth",
    description:
      "Vionsys Global is a premier website design and digital strategy agency with over 07 years of experience. We create powerful, SEO-optimized websites and branding solutions that drive real business results.",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('theme');
    var theme = saved === 'light' || saved === 'dark' ? saved : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" data-scroll-behavior="smooth" suppressHydrationWarning className="h-full bg-background text-foreground antialiased">
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&family=Inter:wght@300;400;500;600;700;800&family=Tinos:wght@700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground-body font-sans selection:bg-accent selection:text-accent-contrast">
        <NavigationProgress />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
