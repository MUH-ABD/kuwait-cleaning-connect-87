import { Star } from "lucide-react";
import { ScrollReveal } from "@/hooks/useScrollAnimation";
import { useLang } from "@/contexts/LangContext";

const reviews = [
  { name: "Ahmed K.", text: { en: "Excellent cleaning service! My apartment has never looked better. Very professional team, I highly recommend them.", ar: "خدمة تنظيف ممتازة! شقتي لم تبدو أفضل من هذا أبداً. فريق محترف جداً، أوصي بهم بشدة." }, rating: 5 },
  { name: "Fatima M.", text: { en: "Very reliable and thorough. They arrived on time and left our office spotless. Will definitely use again.", ar: "موثوقون جداً ودقيقون. وصلوا في الوقت المحدد وتركوا مكتبنا نظيفاً تماماً. سنستخدمهم مرة أخرى بالتأكيد." }, rating: 5 },
  { name: "Mohammad S.", text: { en: "Great deep cleaning service. Fair prices and friendly staff. They pay attention to every detail.", ar: "خدمة تنظيف عميق رائعة. أسعار عادلة وموظفون ودودون. يهتمون بكل التفاصيل." }, rating: 5 },
];

const ReviewsSection = () => {
  const { t, lang } = useLang();

  return (
    <section className="section-padding">
      <div className="container-main">
        <ScrollReveal className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{t("reviews.title")}</h2>
          <div className="flex items-center justify-center gap-2 text-gold">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-current" />
            ))}
            <span className="text-foreground font-semibold ml-2">{t("reviews.rating")}</span>
          </div>
        </ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <ScrollReveal key={r.name} delay={i * 150}>
              <div className="p-6 rounded-2xl border border-border bg-card h-full">
                <div className="flex gap-1 mb-3">
                  {[...Array(r.rating)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-gold fill-current" />
                  ))}
                </div>
                <p className="text-card-foreground text-sm mb-4 leading-relaxed">"{r.text[lang]}"</p>
                <p className="font-semibold text-foreground text-sm">{r.name}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
