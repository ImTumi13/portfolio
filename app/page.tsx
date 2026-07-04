import AboutMe from "@/components/sections/AboutMe";
import Contact from "@/components/sections/Contact";
import Cta from "@/components/sections/Cta";
import Footer from "@/components/sections/Footer";
import Hero from "@/components/sections/Hero";
import HowIWork from "@/components/sections/HowIWork";
import SelectedWork from "@/components/sections/SelectedWork";
import Testimonials from "@/components/sections/Testimonials";
import ToolsExpertise from "@/components/sections/ToolsExpertise";

export default function Home() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <AboutMe />
      {/* <HowIWork /> */}
      <section id='process' className='px-6 py-20 md:py-28'>
        <div className='max-w-6xl mx-auto'>
          <p className='eyebrow'>How I Work</p>
          <h2 className='font-serif-display text-[40px] md:text-[52px] leading-[1.05] mt-4'>
            From idea <br />
            <span className='italic'>to launch.</span>
          </h2>

          <div className='grid sm:grid-cols-3 gap-4 mt-12'>
            {[
              {
                num: "01",
                title: "Discovery & Alignment",
                body: "I start by understanding your goals, users, and constraints. No assumptions — just clear alignment on what we're building and why, before a single screen is designed."
              },
              {
                num: "02",
                title: "Design & Prototyping",
                body: "I work iteratively, starting with wireframes and moving into high-fidelity, interactive prototypes. You get regular check-ins and can give feedback at every stage, not just at the end."
              },
              {
                num: "03",
                title: "Handoff & Support",
                body: "I deliver organised, developer-ready design files and documentation and stay involved through implementation — whether that's guiding a development team or building it out myself with AI tools — to make sure the final product matches the vision."
              }
            ].map((step) => (
              <div key={step.num} className='process-card'>
                <p className='process-num'>{step.num}</p>
                <h3 className='font-serif-display text-[20px] mb-2 leading-snug'>
                  {step.title}
                </h3>
                <p className='text-muted text-[13.5px] leading-relaxed'>
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Testimonials />
      {/* <ToolsExpertise /> */}
      <Contact />
      <Cta />
      <Footer />
    </>
  );
}
