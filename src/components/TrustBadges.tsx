import { Star, Shield, Clock, Users, Award } from "lucide-react";
import { useLang } from "@/contexts/LangContext";

const TrustBadges = () => {
  const { t } = useLang();
  const badges = [
    { icon: Star, label: t("trust.rated") },
    { icon: Shield, label: t("trust.licensed") },
    { icon: Clock, label: t("trust.ontime") },
    { icon: Users, label: t("trust.team") },
    { icon: Award, label: t("trust.guaranteed") },
  ];

  return (
    <section className="bg-section-light py-8">
      <div className="container-main">
        <div className="flex flex-wrap justify-center gap-8 md:gap-12">
          {badges.map((b) => (
            <div key={b.label} className="flex items-center gap-2 text-muted-foreground">
              <b.icon className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium">{b.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBadges;
