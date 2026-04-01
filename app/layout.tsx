import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "Mallada Naveen - Full Stack Developer & Blockchain Enthusiast",
  description: "Professional portfolio of Mallada Naveen, a Full Stack Developer and Blockchain Enthusiast specializing in MERN Stack, Solana, Java, and Python.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
