import { Link } from "react-router-dom";
import { Phone, MapPin, Clock } from "lucide-react";
import { useLang } from "@/contexts/LangContext";

const Footer = () => {
  const { t } = useLang();

  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="container-main py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <h3 className="text-xl font-bold mb-4">Al Jazeera Qrub</h3>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              {t("about.p1").slice(0, 120)}...
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">{t("footer.quicklinks")}</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              {[
                { label: t("nav.home"), to: "/" },
                { label: t("nav.services"), to: "/services" },
                { label: t("nav.about"), to: "/about" },
                { label: t("nav.reviews"), to: "/reviews" },
                { label: t("nav.contact"), to: "/contact" },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="hover:text-primary-foreground transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">{t("footer.services")}</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              {[t("services.house"), t("services.office"), t("services.deep"), t("services.apartment"), t("services.commercial"), t("services.moveinout")].map((s) => (
                <li key={s}>
                  <Link to="/services" className="hover:text-primary-foreground transition-colors">{s}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">{t("footer.contactinfo")}</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/70">
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 mt-0.5 shrink-0" />
                <a href="tel:+96596740889" className="hover:text-primary-foreground">+965 9674 0889</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span>Al Saifi Plus Complex, Al Farwaniyah, Kuwait</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="w-4 h-4 mt-0.5 shrink-0" />
                <span>{t("footer.open")}</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-primary-foreground/20 mt-10 pt-6 text-center text-sm text-primary-foreground/50">
          © {new Date().getFullYear()} Al Jazeera Qrub General Trading Company. {t("footer.rights")}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
