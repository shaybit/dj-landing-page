import type { Metadata } from "next";
import { Heebo, Rubik } from "next/font/google";
import "./globals.css";

const heebo = Heebo({
  variable: "--font-heebo",
  subsets: ["hebrew", "latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const rubik = Rubik({
  variable: "--font-rubik",
  subsets: ["hebrew", "latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Guy Music | DJ & Karaoke - אירועים פרטיים ועסקיים",
  description: "שירותי DJ וקריוקי מקצועיים לאירועים פרטיים ועסקיים. ניסיון רב שנים, ציוד מקצועי, ואווירה בלתי נשכחת.",
  keywords: ["DJ", "קריוקי", "אירועים", "מוזיקה", "חתונות", "בר מצווה", "אירועים עסקיים"],
  icons: {
    icon: "/images/favicon-32x32.png",
    shortcut: "/images/favicon-32x32.png",
    apple: "/images/favicon-32x32.png",
  },
  openGraph: {
    title: "Guy Music | DJ & Karaoke",
    description: "שירותי DJ וקריוקי מקצועיים לאירועים פרטיים ועסקיים",
    type: "website",
    locale: "he_IL",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl">
      <body
        className={`${heebo.variable} ${rubik.variable} antialiased`}
        style={{ fontFamily: "var(--font-heebo), var(--font-rubik), sans-serif" }}
      >
        {children}
      </body>
    </html>
  );
}
