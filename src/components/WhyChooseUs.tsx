import { CheckCircle, Clock, DollarSign, ThumbsUp, ShieldCheck, Users } from "lucide-react";
import { ScrollReveal } from "@/hooks/useScrollAnimation";
import { useLang } from "@/contexts/LangContext";

const WhyChooseUs = () => {
  const { t } = useLang();
  const reasons = [
    { icon: CheckCircle, title: t("why.experienced"), desc: t("why.experienced.desc") },
    { icon: Clock, title: t("why.flexible"), desc: t("why.flexible.desc") },
    { icon: DollarSign, title: t("why.pricing"), desc: t("why.pricing.desc") },
    { icon: ThumbsUp, title: t("why.satisfaction"), desc: t("why.satisfaction.desc") },
    { icon: ShieldCheck, title: t("why.insured"), desc: t("why.insured.desc") },
    { icon: Users, title: t("why.local"), desc: t("why.local.desc") },
  ];

  return (
    <section className="section-padding bg-section-light">
      <div className="container-main">
        <ScrollReveal className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{t("why.title")}</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">{t("why.desc")}</p>
        </ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((r, i) => (
            <ScrollReveal key={r.title} delay={i * 80}>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <r.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{r.title}</h3>
                  <p className="text-sm text-muted-foreground">{r.desc}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
