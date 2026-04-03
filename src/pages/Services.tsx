import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import { Home, Building2, Sparkles, Building, Warehouse, Truck } from "lucide-react";
import { Link } from "react-router-dom";
import { ScrollReveal } from "@/hooks/useScrollAnimation";
import { useLang } from "@/contexts/LangContext";

const servicesData = [
  {
    icon: Home,
    titleKey: "services.house",
    descKey: "services.house.desc",
    benefits: { en: ["Thorough room-by-room cleaning", "Eco-friendly products", "Customizable cleaning plans", "Regular or one-time service"], ar: ["تنظيف شامل غرفة بغرفة", "منتجات صديقة للبيئة", "خطط تنظيف قابلة للتخصيص", "خدمة منتظمة أو لمرة واحدة"] },
  },
  {
    icon: Building2,
    titleKey: "services.office",
    descKey: "services.office.desc",
    benefits: { en: ["After-hours cleaning available", "Desk and workstation sanitization", "Break room and restroom cleaning", "Floor care and vacuuming"], ar: ["تنظيف متاح بعد ساعات العمل", "تعقيم المكاتب ومحطات العمل", "تنظيف غرف الاستراحة والحمامات", "العناية بالأرضيات والكنس"] },
  },
  {
    icon: Sparkles,
    titleKey: "services.deep",
    descKey: "services.deep.desc",
    benefits: { en: ["Behind appliances and furniture", "Grout and tile scrubbing", "Window tracks and baseboards", "Vent and fixture cleaning"], ar: ["خلف الأجهزة والأثاث", "فرك البلاط والسيراميك", "مسارات النوافذ والألواح", "تنظيف فتحات التهوية والتركيبات"] },
  },
  {
    icon: Building,
    titleKey: "services.apartment",
    descKey: "services.apartment.desc",
    benefits: { en: ["Quick turnaround times", "Small to large apartments", "Kitchen and bathroom focus", "Flexible scheduling"], ar: ["أوقات تنفيذ سريعة", "شقق صغيرة إلى كبيرة", "التركيز على المطبخ والحمام", "جدول مرن"] },
  },
  {
    icon: Warehouse,
    titleKey: "services.commercial",
    descKey: "services.commercial.desc",
    benefits: { en: ["Large area coverage", "Industrial-grade equipment", "Safety-compliant cleaning", "Regular maintenance plans"], ar: ["تغطية مساحات كبيرة", "معدات بمستوى صناعي", "تنظيف متوافق مع معايير السلامة", "خطط صيانة منتظمة"] },
  },
  {
    icon: Truck,
    titleKey: "services.moveinout",
    descKey: "services.moveinout.desc",
    benefits: { en: ["Full property cleaning", "Get your deposit back", "Appliance cleaning included", "Same-day availability"], ar: ["تنظيف كامل للعقار", "استرداد التأمين", "تنظيف الأجهزة مشمول", "متاح في نفس اليوم"] },
  },
];

const Services = () => {
  const { t, lang } = useLang();

  return (
    <>
      <Header />
      <main>
        <section className="py-16 md:py-20" style={{ background: "var(--hero-gradient)" }}>
          <div className="container-main text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold text-primary-foreground mb-4">{t("services.title")}</h1>
            <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">{t("services.page.desc")}</p>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-main space-y-12">
            {servicesData.map((s, i) => (
              <ScrollReveal key={s.titleKey}>
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center`}>
                  <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="w-14 h-14 rounded-2xl bg-accent flex items-center justify-center mb-4">
                      <s.icon className="w-7 h-7 text-primary" />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">{t(s.titleKey)}</h2>
                    <p className="text-muted-foreground leading-relaxed mb-4">{t(s.descKey)}</p>
                    <ul className="space-y-2 mb-6">
                      {s.benefits[lang].map((b) => (
                        <li key={b} className="flex items-center gap-2 text-sm text-foreground">
                          <span className="text-primary">✓</span> {b}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-3">
                      <Button asChild>
                        <Link to="/contact">{t("hero.quote")}</Link>
                      </Button>
                      <Button asChild variant="outline">
                        <a href="tel:+96596740889">
                          <Phone className="w-4 h-4" />
                          {t("hero.call")}
                        </a>
                      </Button>
                    </div>
                  </div>
                  <div className={`aspect-video rounded-2xl bg-accent flex items-center justify-center ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                    <s.icon className="w-20 h-20 text-primary/30" />
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
};

export default Services;
