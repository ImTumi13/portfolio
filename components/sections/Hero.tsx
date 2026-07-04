import SwappingTitle from "@/components/SwappingTitle";

const ROLES = [
  "Digital Designer",
  "Product Designer",
  "UI/UX Designer",
  "Brand Designer",
  "Web Designer",
];

export default function Hero() {
  return (
    <section className="px-6 pt-12 md:pt-16 pb-16 md:pb-24">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-[1.2fr_1fr] gap-10 md:gap-12 items-center">
          {/* Left: Name + role + tagline */}
          <div className="order-2 md:order-1">
            <h1 className="font-serif-display text-white text-[64px] sm:text-[80px] md:text-[104px] leading-[0.95] tracking-tight fade-up">
              Oluwaseun
              <br />
              Jephthah
            </h1>

            {/* Contact mini-links */}
            <div
              className="mt-6 flex items-center gap-5 fade-up"
              style={{ animationDelay: "100ms" }}
            >
              <a
                href="mailto:oluwaseun@example.com"
                className="flex items-center gap-2 text-[13px] text-muted hover:text-white transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                Email Me
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[13px] text-muted hover:text-white transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
                </svg>
                LinkedIn
              </a>
            </div>

            {/* Role — swapping animation */}
            <p
              className="font-mono text-accent text-[22px] md:text-[26px] mt-10 fade-up"
              style={{ animationDelay: "180ms" }}
            >
              <SwappingTitle words={ROLES} interval={2400} />
            </p>

            {/* Tagline */}
            <p
              className="font-mono text-white text-[18px] md:text-[22px] leading-[1.55] mt-6 max-w-xl fade-up"
              style={{ animationDelay: "240ms" }}
            >
              Hi, I&apos;m Tumi, a Product designer,{" "}
              <span className="text-accent">creating</span> intuitive Digital{" "}
              <span className="text-blue-400">Experiences</span>
            </p>

            {/* Why hire me */}
            <div
              className="mt-12 max-w-md fade-up"
              style={{ animationDelay: "300ms" }}
            >
              <p className="eyebrow">Why Hire Me?</p>
              <p className="text-muted text-[15px] leading-[1.7] mt-3">
                Developing smart digital solutions with scalability and
                performance in mind.
              </p>
            </div>
          </div>

          {/* Right: Portrait oval */}
          <div
            className="order-1 md:order-2 flex justify-center md:justify-end fade-up"
            style={{ animationDelay: "120ms" }}
          >
            <div className="relative w-[280px] h-[360px] sm:w-[340px] sm:h-[440px] md:w-[380px] md:h-[480px] rounded-[25%] overflow-hidden border border-line-strong bg-bg-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/portrait.jpg"
                alt="Portrait of Oluwaseun Jephthah"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}