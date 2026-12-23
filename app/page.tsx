import Reveal from "@/components/Reveal";
import InkTrail from "@/components/InkTrail";
import Hero from "@/components/sections/Hero";
import AboutMe from "@/components/sections/AboutMe";
import HowIWork from "@/components/sections/HowIWork";
import SelectedWork from "@/components/sections/SelectedWork";
import ToolsExpertise from "@/components/sections/ToolsExpertise";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import footerStyles from "@/components/sections/Footer.module.css";

export default function Home() {
  return (
    <>
      <Reveal className={`notebook ${footerStyles.beforeFooter}`}>
        <Hero />
        <AboutMe />
        <HowIWork />
        <SelectedWork />
        <ToolsExpertise />
        <Contact />
        <InkTrail />
      </Reveal>
      <Footer home />
    </>
  );
}
