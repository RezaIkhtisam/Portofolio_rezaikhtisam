import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, Sora } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "600", "700"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "REZA IKHTISAM — Web Developer & Mahasiswa Teknik Informatika",
  description:
    "Portfolio resmi Reza Ikhtisam — Web Developer & Mahasiswa S1 Teknik Informatika Universitas Teknologi Bandung. Berpengalaman dalam HTML, CSS, JavaScript, PHP, Laravel, Java, dan MySQL.",
  keywords: [
    "Reza Ikhtisam",
    "Web Developer",
    "Mahasiswa Teknik Informatika",
    "Universitas Teknologi Bandung",
    "Laravel",
    "PHP",
    "MySQL",
    "Portfolio",
  ],
  authors: [{ name: "Reza Ikhtisam" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${spaceGrotesk.variable} ${inter.variable} ${sora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#030508] text-[#E0F2FE] selection:bg-[#00F0FF] selection:text-[#030508]">
        {children}
      </body>
    </html>
  );
}
