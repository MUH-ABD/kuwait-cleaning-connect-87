import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import ReviewsSection from "@/components/ReviewsSection";
import CTASection from "@/components/CTASection";
import { ScrollReveal } from "@/hooks/useScrollAnimation";
import { Star, ShieldCheck, Award, ThumbsUp } from "lucide-react";
import { useLang } from "@/contexts/LangContext";

const Reviews = () => {
  const { t } = useLang();

  return (
    <>
      <Header />
      <main>
        <section className="py-16 md:py-20" style={{ background: "var(--hero-gradient)" }}>
          <div className="container-main text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold text-primary-foreground mb-4">{t("reviews.page.title")}</h1>
            <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">{t("reviews.page.desc")}</p>
          </div>
        </section>

        <section className="section-padding bg-section-light">
          <div className="container-main">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              {[
                { icon: Star, value: "5.0", label: t("reviews.google") },
                { icon: ThumbsUp, value: "100%", label: t("reviews.satisfaction") },
                { icon: Award, value: "500+", label: t("reviews.happy") },
              ].map((s, i) => (
                <ScrollReveal key={s.label} delay={i * 100}>
                  <div className="p-6 rounded-2xl bg-card border border-border">
                    <s.icon className="w-8 h-8 text-gold mx-auto mb-3" />
                    <div className="text-3xl font-bold text-foreground">{s.value}</div>
                    <div className="text-sm text-muted-foreground">{s.label}</div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <ReviewsSection />

        <section className="section-padding bg-section-light">
          <div className="container-main text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <ShieldCheck className="w-6 h-6 text-primary" />
              <span className="font-semibold text-foreground">{t("reviews.verified")}</span>
            </div>
            <p className="text-muted-foreground max-w-xl mx-auto">{t("reviews.verified.desc")}</p>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
};

export default Reviews;
