import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#eaf0f6",
};

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://injamamhaque.com"),
  title: "Injamam ul Haque — Computer Science Educator, Software Builder & Researcher",
  description:
    "Interactive 3D and plain portfolio of Injamam ul Haque: Cambridge CS educator, founder of Inspired Learning with Injamam, forward-deployed AI & software builder, and IEEE Access author.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Injamam ul Haque — Portfolio",
    description:
      "I teach computer science and build software and AI tools. Explore teaching simulators, IEEE Access publications, AI systems, deployments, and credentials.",
    url: "https://injamamhaque.com",
    siteName: "Injamam ul Haque",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Injamam ul Haque — Portfolio",
    description:
      "Cambridge CS educator, forward-deployed AI & software builder, and IEEE Access author.",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Injamam ul Haque",
  url: "https://injamamhaque.com",
  jobTitle: "Senior Computer Science Teacher & AI Engineer",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Independent University, Bangladesh",
  },
  sameAs: [
    "https://github.com/injamam00155",
    "https://www.linkedin.com/in/injamam00155/",
    "https://orcid.org/0009-0006-8424-7861",
    "https://scholar.google.com/citations?user=odHkZ7gAAAAJ",
    "https://www.scopus.com/authid/detail.uri?authorId=59364867200",
    "https://www.researchgate.net/profile/Injamam-Ul-Haque",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
