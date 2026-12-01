import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Vionsys Digital | Website Design Agency for Bold Brands & Digital Growth",
    template: "%s | Vionsys Digital",
  },
  description:
    "Vionsys Digital is a premier website design and digital strategy agency with over 20 years of experience. We create powerful, SEO-optimized websites and branding solutions that drive real business results.",
  keywords: [
    "website design agency",
    "Vionsys Digital",
    "branding agency",
    "digital marketing",
    "SEO services",
    "website maintenance",
    "custom software",
    "enterprise web design",
  ],
  authors: [{ name: "Vionsys Digital" }],
  creator: "Vionsys Digital",
  publisher: "Vionsys Digital",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://vionsysglobal.com",
    siteName: "Vionsys Digital",
    title: "Vionsys Digital | Website Design Agency for Bold Brands & Digital Growth",
    description:
      "Vionsys Digital is a premier website design and digital strategy agency with over 20 years of experience. We create powerful, SEO-optimized websites and branding solutions that drive real business results.",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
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
    <html lang="en" className="h-full bg-black text-white antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-black text-[#d6dcdc] font-sans selection:bg-[#00fffc] selection:text-black">
        {children}
      </body>
    </html>
  );
}
