import { ScrollReveal } from "@/hooks/useScrollAnimation";
import { useLang } from "@/contexts/LangContext";

const AboutSection = () => {
  const { t } = useLang();

  return (
    <section className="section-padding">
      <div className="container-main">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">{t("about.title")}</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">{t("about.p1")}</p>
            <p className="text-muted-foreground leading-relaxed mb-6">{t("about.p2")}</p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { num: "500+", label: t("about.customers") },
                { num: "5.0", label: t("about.rating") },
                { num: "6+", label: t("about.servicesoffered") },
                { num: "24/7", label: t("about.support") },
              ].map((s) => (
                <div key={s.label} className="p-4 rounded-xl bg-accent text-center">
                  <div className="text-2xl font-bold text-primary">{s.num}</div>
                  <div className="text-sm text-accent-foreground">{s.label}</div>
                </div>
              ))}
            </div>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <div className="aspect-square rounded-2xl bg-accent flex items-center justify-center overflow-hidden">
              <div className="text-center p-8">
                <div className="text-6xl mb-4">🧹</div>
                <h3 className="text-xl font-bold text-accent-foreground">{t("cleaning.excellence")}</h3>
                <p className="text-sm text-muted-foreground mt-2">{t("cleaning.excellence.desc")}</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
