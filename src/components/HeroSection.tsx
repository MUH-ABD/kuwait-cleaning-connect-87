import { Phone, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useLang } from "@/contexts/LangContext";
import heroImg from "@/assets/hero-cleaning.jpg";

const HeroSection = () => {
  const { t } = useLang();

  return (
    <section className="relative overflow-hidden" style={{ background: "var(--hero-gradient)" }}>
      <div className="absolute inset-0">
        <img src={heroImg} alt="Professional cleaning team working in Kuwait" width={1920} height={1080} className="w-full h-full object-cover opacity-20" />
      </div>
      <div className="relative container-main py-20 md:py-32">
        <div className="max-w-2xl animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-foreground/15 text-primary-foreground text-sm font-medium mb-6">
            {t("hero.badge")}
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary-foreground leading-tight mb-6">
            {t("hero.title")}
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/85 mb-8 leading-relaxed">
            {t("hero.desc")}
          </p>
          <div className="flex flex-wrap gap-4">
            <Button asChild variant="hero" size="lg" className="h-14 px-8 rounded-xl">
              <a href="tel:+96596740889">
                <Phone className="w-5 h-5" />
                {t("hero.call")}
              </a>
            </Button>
            <Button asChild variant="hero-outline" size="lg" className="h-14 px-8 rounded-xl">
              <Link to="/contact">
                <FileText className="w-5 h-5" />
                {t("hero.quote")}
              </Link>
            </Button>
          </div>
          <div className="flex flex-wrap gap-6 mt-10 text-primary-foreground/80 text-sm">
            {[t("hero.trust1"), t("hero.trust2"), t("hero.trust3")].map((text) => (
              <span key={text}>{text}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
