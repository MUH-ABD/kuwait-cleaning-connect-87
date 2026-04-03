import { Phone, MapPin, Clock } from "lucide-react";
import QuoteForm from "./QuoteForm";
import { ScrollReveal } from "@/hooks/useScrollAnimation";
import { useLang } from "@/contexts/LangContext";

const ContactSection = () => {
  const { t } = useLang();

  return (
    <section className="section-padding" id="contact">
      <div className="container-main">
        <ScrollReveal className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{t("contact.title")}</h2>
          <p className="text-muted-foreground">{t("contact.desc")}</p>
        </ScrollReveal>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <ScrollReveal>
            <div className="p-8 rounded-2xl border border-border bg-card">
              <h3 className="text-xl font-bold text-card-foreground mb-6">{t("contact.form.title")}</h3>
              <QuoteForm />
            </div>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <div className="space-y-6">
              <div className="p-6 rounded-2xl border border-border bg-card">
                <h3 className="text-lg font-semibold text-card-foreground mb-4">{t("contact.info")}</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium text-foreground">{t("contact.phone")}</p>
                      <a href="tel:+96596740889" className="text-primary hover:underline">+965 9674 0889</a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium text-foreground">{t("contact.address")}</p>
                      <p className="text-muted-foreground text-sm">200, Al Saifi Plus Complex, Al Farwaniyah, Kuwait</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium text-foreground">{t("contact.hours")}</p>
                      <p className="text-muted-foreground text-sm">{t("contact.hours.value")}</p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="rounded-2xl overflow-hidden border border-border h-64">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3477.5!2d47.95!3d29.33!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjnCsDE5JzQ4LjAiTiA0N8KwNTcnMDAuMCJF!5e0!3m2!1sen!2skw!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Al Jazeera Qrub location"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
