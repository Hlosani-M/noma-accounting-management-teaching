import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: "Bookkeeping at Tsholotsho Institutions",
  description:
    "Learn how to effectively manage your institution's books with practical bookkeeping skills, interactive tools, and real-world examples.",
  openGraph: {
    title: "Bookkeeping at Tsholotsho Institutions",
    description:
      "Master financial record-keeping for schools, tuckshops, and community projects. Free educational resource with interactive tools and a knowledge quiz.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bookkeeping at Tsholotsho Institutions",
    description:
      "Master financial record-keeping for schools, tuckshops, and community projects.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} scroll-smooth`}>
      <body className="min-h-full bg-white text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
