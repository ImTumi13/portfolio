import type { Metadata } from "next";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/caveat";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource/kalam/latin-400.css";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: {
    default: "ImLase | Product Designer in Lagos",
    template: "%s | ImLase",
  },
  description: "Product design by Oluwaseun (ImLase). Explore web and mobile projects, from food delivery to beauty commerce, and see how I work.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Navbar />
        <main id="main">{children}</main>
      </body>
    </html>
  );
}
