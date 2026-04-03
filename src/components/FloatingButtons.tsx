import { Phone, MessageCircle } from "lucide-react";
import { useLang } from "@/contexts/LangContext";

const FloatingButtons = () => {
  const { t } = useLang();

  return (
    <>
      <a
        href="https://wa.me/96596740889"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-24 right-4 z-40 w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
        aria-label="Contact on WhatsApp"
      >
        <MessageCircle className="w-7 h-7 text-[#fff]" />
      </a>
      <a
        href="tel:+96596740889"
        className="fixed bottom-4 left-4 right-4 z-40 md:hidden flex items-center justify-center gap-2 h-14 rounded-xl bg-primary text-primary-foreground font-bold shadow-lg"
      >
        <Phone className="w-5 h-5" />
        {t("mobile.call")}
      </a>
    </>
  );
};

export default FloatingButtons;
