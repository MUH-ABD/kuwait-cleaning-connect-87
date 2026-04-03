import { MapPin } from "lucide-react";
import { ScrollReveal } from "@/hooks/useScrollAnimation";
import { useLang } from "@/contexts/LangContext";

const areas = ["Kuwait City", "Al Farwaniyah", "Hawally", "Ahmadi", "Jahra", "Mubarak Al-Kabeer", "Salmiya", "Mangaf"];

const ServiceAreas = () => {
  const { t } = useLang();

  return (
    <section className="section-padding bg-section-light">
      <div className="container-main">
        <ScrollReveal className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{t("areas.title")}</h2>
          <p className="text-muted-foreground">{t("areas.desc")}</p>
        </ScrollReveal>
        <ScrollReveal delay={200}>
          <div className="flex flex-wrap justify-center gap-3">
            {areas.map((a) => (
              <div key={a} className="flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border text-sm font-medium text-foreground">
                <MapPin className="w-4 h-4 text-primary" />
                {a}
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default ServiceAreas;
