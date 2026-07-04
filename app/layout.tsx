import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import ReactLenis from "lenis/react";

export const metadata: Metadata = {
  title: "Oluwaseun Jephthah | Product Designer & Developer",
  description:
    "Designer who cares about how things look, how they feel, and whether they actually work.",
  icons: {
    icon: "/favicon.ico"
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en' suppressHydrationWarning>
      <body className='bg-bg text-white font-sans antialiased'>
        <Navbar />
        <main>
          <ReactLenis root>{children}</ReactLenis>
        </main>
      </body>
    </html>
  );
}
