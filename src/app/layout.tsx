import type { Metadata } from "next";
import { Inter, Playfair_Display, Limelight, Cinzel } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const limelight = Limelight({
  variable: "--font-limelight",
  subsets: ["latin"],
  display: "swap",
  weight: ["400"],
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://theoutofhanders.com"),
  title: {
    default: "The Out of Handers — Jazz, Swing, Soul & Blues from North London",
    template: "%s · The Out of Handers",
  },
  description:
    "A five-piece jazz and swing band from Stanmore, blending smooth vocals, classic standards, soul and blues. Available as a duo, trio or full five-piece.",
  openGraph: {
    title: "The Out of Handers",
    description:
      "Feel the Swing. Move to the Beat. A five-piece jazz and swing band from Stanmore.",
    type: "website",
    locale: "en_GB",
    images: ["/images/band-photo.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Out of Handers",
    description: "Feel the Swing. Move to the Beat.",
    images: ["/images/band-photo.jpg"],
  },
  icons: {
    icon: "/images/logo.jpeg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${limelight.variable} ${cinzel.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
