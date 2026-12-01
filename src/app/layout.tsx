import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Vionsys Global | B2B Brand Strategy & Marketing Agency",
    template: "%s | Vionsys Global",
  },
  description:
    "Vionsys Global is a B2B brand strategy and marketing agency working with founders and CMOs in the USA, UAE, UK, and Australia. Brand First. Growth Always.",
  keywords: [
    "Vionsys Global",
    "B2B brand strategy agency",
    "brand identity",
    "brand strategy",
    "generative engine optimisation",
    "GEO",
    "B2B marketing agency",
    "AI search optimisation",
  ],
  authors: [{ name: "Vionsys Global" }],
  creator: "Vionsys Global",
  publisher: "Vionsys Global",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://vionsysglobal.com",
    siteName: "Vionsys Global",
    title: "Vionsys Global | B2B Brand Strategy & Marketing Agency",
    description:
      "Vionsys Global is a B2B brand strategy and marketing agency working with founders and CMOs in the USA, UAE, UK, and Australia. Brand First. Growth Always.",
  },
};

export const viewport: Viewport = {
  themeColor: "#f7f8f9",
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
    <html lang="en" className="h-full bg-[#f7f8f9] text-[#112d38] antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#f7f8f9] text-[#4b5e66] font-sans selection:bg-[#165b6d] selection:text-white">
        {children}
      </body>
    </html>
  );
}
