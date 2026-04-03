import { Home, Building2, Sparkles, Building, Warehouse, Truck } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/hooks/useScrollAnimation";
import { useLang } from "@/contexts/LangContext";

const ServicesOverview = () => {
  const { t } = useLang();
  const services = [
    { icon: Home, title: t("services.house"), desc: t("services.house.desc") },
    { icon: Building2, title: t("services.office"), desc: t("services.office.desc") },
    { icon: Sparkles, title: t("services.deep"), desc: t("services.deep.desc") },
    { icon: Building, title: t("services.apartment"), desc: t("services.apartment.desc") },
    { icon: Warehouse, title: t("services.commercial"), desc: t("services.commercial.desc") },
    { icon: Truck, title: t("services.moveinout"), desc: t("services.moveinout.desc") },
  ];

  return (
    <section className="section-padding">
      <div className="container-main">
        <ScrollReveal className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{t("services.title")}</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">{t("services.desc")}</p>
        </ScrollReveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <ScrollReveal key={s.title} delay={i * 100}>
              <div className="group p-6 rounded-2xl border border-border bg-card hover:shadow-lg hover:border-primary/30 transition-all duration-300 h-full">
                <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
                  <s.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-card-foreground mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{s.desc}</p>
                <Button asChild variant="link" className="p-0 h-auto">
                  <Link to="/services">{t("services.learn")}</Link>
                </Button>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesOverview;
