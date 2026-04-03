import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import AboutSection from "@/components/AboutSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import CTASection from "@/components/CTASection";
import { ScrollReveal } from "@/hooks/useScrollAnimation";
import { useLang } from "@/contexts/LangContext";

const About = () => {
  const { t } = useLang();

  return (
    <>
      <Header />
      <main>
        <section className="py-16 md:py-20" style={{ background: "var(--hero-gradient)" }}>
          <div className="container-main text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold text-primary-foreground mb-4">{t("about.page.title")}</h1>
            <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">{t("about.page.desc")}</p>
          </div>
        </section>
        <AboutSection />
        <WhyChooseUs />
        <section className="section-padding">
          <div className="container-main">
            <ScrollReveal className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-foreground mb-6">{t("about.mission.title")}</h2>
              <p className="text-muted-foreground leading-relaxed text-lg">{t("about.mission.text")}</p>
            </ScrollReveal>
          </div>
        </section>
        <CTASection />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
};

export default About;
