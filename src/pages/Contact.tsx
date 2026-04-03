import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import ContactSection from "@/components/ContactSection";
import { useLang } from "@/contexts/LangContext";

const Contact = () => {
  const { t } = useLang();

  return (
    <>
      <Header />
      <main>
        <section className="py-16 md:py-20" style={{ background: "var(--hero-gradient)" }}>
          <div className="container-main text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold text-primary-foreground mb-4">{t("contact.page.title")}</h1>
            <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">{t("contact.page.desc")}</p>
          </div>
        </section>
        <ContactSection />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
};

export default Contact;
