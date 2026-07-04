import Link from "next/link";

export default function Footer() {
  return (
    <footer className="px-6 py-10 border-t border-line">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        <p className="text-muted text-[12px]">
          © {new Date().getFullYear()} Oluwaseun Jephthah — Designed &amp; built
          with care.
        </p>
        <div className="flex items-center gap-5 text-[12px] text-muted">
          <a
            href="mailto:hello@example.com"
            className="hover:text-white transition-colors"
          >
            hello@example.com
          </a>
          <Link href="/about" className="hover:text-white transition-colors">
            About
          </Link>
          <Link href="/#contact" className="hover:text-white transition-colors">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}