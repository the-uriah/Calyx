import type { Metadata } from "next";
import { Inter, Rock_Salt, Orbitron } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });
const rockSalt = Rock_Salt({ 
  weight: "400",
  subsets: ["latin"],
  variable: '--font-rock-salt',
});
const orbitron = Orbitron({
  subsets: ["latin"],
  variable: '--font-orbitron',
});

export const metadata: Metadata = {
  title: "Calyx - YouTube Subtitle Extractor",
  description: "Extract subtitles from YouTube videos instantly.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} ${rockSalt.variable} ${orbitron.variable}`}>{children}</body>
    </html>
  );
}
