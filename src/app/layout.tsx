import type { Metadata } from "next";
import "./globals.css";
import "./premium.css";

export const metadata: Metadata = {
  title: "Satyam Vishwakarma | Full Stack Developer",
  description:
    "B.Sc. IT graduate and Full Stack Developer. Explore my projects in e-commerce, inventory management, real-time communication and recruitment.",
  applicationName: "SATYAM.DEV",
  keywords: [
    "Satyam Vishwakarma",
    "Full Stack Developer",
    "MERN Stack Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript",
    "Software Developer",
    "Developer Portfolio",
  ],
  authors: [
    {
      name: "Satyam Vishwakarma",
      url: "https://github.com/satyam7vishwakarma",
    },
  ],
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    title: "Satyam Vishwakarma | Full Stack Developer",
    description:
      "Explore my full stack development projects and technical skills.",
    type: "website",
    siteName: "SATYAM.DEV",
  },
  twitter: {
    card: "summary",
    title: "Satyam Vishwakarma | Developer Portfolio",
    description:
      "Full Stack Developer portfolio and featured projects.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}