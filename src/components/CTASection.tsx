import { Phone, FileText, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useLang } from "@/contexts/LangContext";

const CTASection = () => {
  const { t } = useLang();

  return (
    <section className="py-16 md:py-20" style={{ background: "var(--hero-gradient)" }}>
      <div className="container-main text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">{t("cta.title")}</h2>
        <p className="text-lg text-primary-foreground/80 mb-8 max-w-xl mx-auto">{t("cta.desc")}</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button asChild variant="hero" size="lg" className="h-14 px-8 rounded-xl bg-primary-foreground text-primary hover:bg-primary-foreground/90">
            <a href="tel:+96596740889">
              <Phone className="w-5 h-5" />
              Call +965 9674 0889
            </a>
          </Button>
          <Button asChild variant="hero-outline" size="lg" className="h-14 px-8 rounded-xl">
            <Link to="/contact">
              <FileText className="w-5 h-5" />
              {t("hero.quote")}
            </Link>
          </Button>
          <Button asChild variant="hero-outline" size="lg" className="h-14 px-8 rounded-xl">
            <a href="/Al-Jazeera-Qrub-Brochure.pdf" download>
              <Download className="w-5 h-5" />
              {t("brochure.download")}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
