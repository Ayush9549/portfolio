import type { Metadata } from "next";
import { Syne, Space_Mono, Outfit } from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["700", "800"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "600", "800"],
});

export const metadata: Metadata = {
  title: "Ayush Kumawat | Full Stack Developer & DevOps (AWS)",
  description: "Ayush Kumawat is a Full Stack Developer who builds web and mobile apps with Next.js, React Native and Node.js, deploys them on AWS with CI/CD, manages PostgreSQL and MongoDB databases, migrates Supabase to AWS, and publishes apps to Google Play and the App Store.",
  keywords: "Ayush Kumawat, Full Stack Developer, DevOps Engineer, AWS, Docker, GitHub Actions CI/CD, Supabase to AWS migration, Next.js Developer, React Native, Expo, Node.js, PostgreSQL, MongoDB, App Publishing",
  authors: [{ name: "Ayush Kumawat" }],
  openGraph: {
    title: "Ayush Kumawat | Full Stack Developer & DevOps (AWS)",
    description: "Full Stack Developer: web and mobile apps, AWS deployment, CI/CD, database migration and app store releases.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${spaceMono.variable} ${outfit.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        suppressHydrationWarning
        className="min-h-full bg-background text-text-main font-sans selection:bg-accent selection:text-background overflow-x-hidden"
      >
        {children}
      </body>
    </html>
  );
}
