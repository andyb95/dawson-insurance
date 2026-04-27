import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dawson Insurance | Provo, Utah | Health, Life, Auto & Home",
  description:
    "Protecting families across Provo and Utah County with personalized health, life, auto, and home insurance solutions. Get your free quote today.",
  keywords:
    "insurance agent provo utah, health insurance provo, life insurance utah county, auto insurance provo, home insurance provo",
  openGraph: {
    title: "Dawson Insurance | Protecting What Matters Most",
    description:
      "Professional insurance solutions in Provo, Utah. Health, life, auto, and home coverage tailored to your family's needs.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
