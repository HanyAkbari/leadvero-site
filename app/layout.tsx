import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://leadvero.net"),
  title: {
    default: "LeadVero | Digital Solutions for Business Growth",
    template: "%s | LeadVero",
  },
  description:
    "LeadVero helps businesses grow through digital strategy, website development, marketing, and business automation.",
  applicationName: "LeadVero",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}