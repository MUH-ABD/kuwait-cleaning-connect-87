import React, { createContext, useContext, useState, useCallback } from "react";

type Lang = "en" | "ar";

interface LangContextType {
  lang: Lang;
  toggleLang: () => void;
  t: (key: string) => string;
  dir: "ltr" | "rtl";
}

const translations: Record<string, Record<Lang, string>> = {
  "nav.home": { en: "Home", ar: "الرئيسية" },
  "nav.services": { en: "Services", ar: "خدماتنا" },
  "nav.about": { en: "About", ar: "من نحن" },
  "nav.reviews": { en: "Reviews", ar: "التقييمات" },
  "nav.contact": { en: "Contact", ar: "اتصل بنا" },
  "hero.badge": { en: "⭐ 5.0 Rated — Trusted in Kuwait", ar: "⭐ تقييم 5.0 — موثوق في الكويت" },
  "hero.title": { en: "Professional Cleaning Services in Kuwait You Can Trust", ar: "خدمات تنظيف احترافية في الكويت يمكنك الوثوق بها" },
  "hero.desc": { en: "From homes to offices, Al Jazeera Qrub delivers spotless results every time. Fast, reliable, and affordable cleaning across Kuwait City and Al Farwaniyah.", ar: "من المنازل إلى المكاتب، تقدم الجزيرة قرب نتائج نظيفة في كل مرة. تنظيف سريع وموثوق وبأسعار معقولة في مدينة الكويت والفروانية." },
  "hero.call": { en: "Call Now", ar: "اتصل الآن" },
  "hero.quote": { en: "Get Free Quote", ar: "احصل على عرض مجاني" },
  "hero.trust1": { en: "✓ Licensed & Insured", ar: "✓ مرخص ومؤمن" },
  "hero.trust2": { en: "✓ Same-Day Service", ar: "✓ خدمة في نفس اليوم" },
  "hero.trust3": { en: "✓ 100% Satisfaction", ar: "✓ رضا 100%" },
  "trust.rated": { en: "5-Star Rated", ar: "تقييم 5 نجوم" },
  "trust.licensed": { en: "Fully Licensed", ar: "مرخص بالكامل" },
  "trust.ontime": { en: "On-Time Service", ar: "خدمة في الوقت المحدد" },
  "trust.team": { en: "Professional Team", ar: "فريق محترف" },
  "trust.guaranteed": { en: "Satisfaction Guaranteed", ar: "ضمان الرضا" },
  "services.title": { en: "Our Cleaning Services", ar: "خدمات التنظيف لدينا" },
  "services.desc": { en: "We offer a full range of professional cleaning services to keep your home and business sparkling clean.", ar: "نقدم مجموعة كاملة من خدمات التنظيف الاحترافية للحفاظ على نظافة منزلك وعملك." },
  "services.learn": { en: "Learn More →", ar: "اعرف المزيد ←" },
  "services.house": { en: "House Cleaning", ar: "تنظيف المنازل" },
  "services.house.desc": { en: "Complete residential cleaning tailored to your home's needs.", ar: "تنظيف سكني شامل مصمم حسب احتياجات منزلك." },
  "services.office": { en: "Office Cleaning", ar: "تنظيف المكاتب" },
  "services.office.desc": { en: "Keep your workplace spotless and productive.", ar: "حافظ على نظافة مكان عملك وإنتاجيته." },
  "services.deep": { en: "Deep Cleaning", ar: "تنظيف عميق" },
  "services.deep.desc": { en: "Thorough top-to-bottom cleaning for a fresh start.", ar: "تنظيف شامل من الأعلى إلى الأسفل لبداية جديدة." },
  "services.apartment": { en: "Apartment Cleaning", ar: "تنظيف الشقق" },
  "services.apartment.desc": { en: "Efficient cleaning for apartments of all sizes.", ar: "تنظيف فعال للشقق بجميع الأحجام." },
  "services.commercial": { en: "Commercial Cleaning", ar: "تنظيف تجاري" },
  "services.commercial.desc": { en: "Reliable cleaning solutions for commercial spaces.", ar: "حلول تنظيف موثوقة للمساحات التجارية." },
  "services.moveinout": { en: "Move In/Out Cleaning", ar: "تنظيف الانتقال" },
  "services.moveinout.desc": { en: "Get your deposit back with our move-out service.", ar: "استرد تأمينك مع خدمة تنظيف الانتقال." },
  "why.title": { en: "Why Choose Al Jazeera Qrub?", ar: "لماذا تختار الجزيرة قرب؟" },
  "why.desc": { en: "We're committed to providing the highest quality cleaning services in Kuwait.", ar: "نحن ملتزمون بتقديم أعلى جودة لخدمات التنظيف في الكويت." },
  "why.experienced": { en: "Experienced Team", ar: "فريق ذو خبرة" },
  "why.experienced.desc": { en: "Trained and vetted professionals with years of cleaning experience.", ar: "محترفون مدربون وموثقون مع سنوات من الخبرة." },
  "why.flexible": { en: "Flexible Scheduling", ar: "جدول مرن" },
  "why.flexible.desc": { en: "Book at your convenience — we work around your schedule.", ar: "احجز في الوقت المناسب لك — نعمل وفق جدولك." },
  "why.pricing": { en: "Fair Pricing", ar: "أسعار عادلة" },
  "why.pricing.desc": { en: "Competitive rates with no hidden fees. Get a free quote today.", ar: "أسعار تنافسية بدون رسوم مخفية. احصل على عرض مجاني اليوم." },
  "why.satisfaction": { en: "Satisfaction Guaranteed", ar: "ضمان الرضا" },
  "why.satisfaction.desc": { en: "Not happy? We'll re-clean at no extra cost.", ar: "غير راضٍ؟ سنعيد التنظيف بدون تكلفة إضافية." },
  "why.insured": { en: "Licensed & Insured", ar: "مرخص ومؤمن" },
  "why.insured.desc": { en: "Fully licensed and insured for your peace of mind.", ar: "مرخص ومؤمن بالكامل لراحة بالك." },
  "why.local": { en: "Local & Trusted", ar: "محلي وموثوق" },
  "why.local.desc": { en: "Proudly serving Kuwait City and Al Farwaniyah community.", ar: "نخدم بفخر مجتمع مدينة الكويت والفروانية." },
  "about.title": { en: "About Al Jazeera Qrub", ar: "عن الجزيرة قرب" },
  "about.p1": { en: "Al Jazeera Qrub General Trading Company is a trusted cleaning service provider based in Kuwait. Located in Al Saifi Plus Complex, Al Farwaniyah, we serve homeowners, businesses, and property managers across Kuwait City and surrounding areas.", ar: "شركة الجزيرة قرب للتجارة العامة هي مزود خدمات تنظيف موثوق في الكويت. تقع في مجمع الصيفي بلس، الفروانية، نخدم أصحاب المنازل والشركات ومديري العقارات في مدينة الكويت والمناطق المحيطة." },
  "about.p2": { en: "Our mission is simple: deliver exceptional cleaning results with professionalism, reliability, and fair pricing. Every member of our team is trained, vetted, and committed to your satisfaction.", ar: "مهمتنا بسيطة: تقديم نتائج تنظيف استثنائية بمهنية وموثوقية وأسعار عادلة. كل عضو في فريقنا مدرب وموثق وملتزم برضاك." },
  "about.customers": { en: "Happy Customers", ar: "عملاء سعداء" },
  "about.rating": { en: "Google Rating", ar: "تقييم جوجل" },
  "about.servicesoffered": { en: "Services Offered", ar: "خدمات مقدمة" },
  "about.support": { en: "Customer Support", ar: "دعم العملاء" },
  "reviews.title": { en: "What Our Customers Say", ar: "ماذا يقول عملاؤنا" },
  "reviews.rating": { en: "5.0 Rating", ar: "تقييم 5.0" },
  "areas.title": { en: "Areas We Serve", ar: "المناطق التي نخدمها" },
  "areas.desc": { en: "Providing professional cleaning services across Kuwait.", ar: "نقدم خدمات تنظيف احترافية في جميع أنحاء الكويت." },
  "cta.title": { en: "Ready for a Spotless Space?", ar: "مستعد لمكان نظيف؟" },
  "cta.desc": { en: "Get a free, no-obligation quote today. Our team is ready to make your space shine.", ar: "احصل على عرض أسعار مجاني بدون التزام اليوم. فريقنا جاهز لجعل مكانك يلمع." },
  "contact.title": { en: "Get in Touch", ar: "تواصل معنا" },
  "contact.desc": { en: "Ready for a free quote? Fill out the form or give us a call.", ar: "مستعد لعرض مجاني؟ املأ النموذج أو اتصل بنا." },
  "contact.form.title": { en: "Request a Free Quote", ar: "اطلب عرض أسعار مجاني" },
  "contact.info": { en: "Contact Information", ar: "معلومات الاتصال" },
  "contact.phone": { en: "Phone", ar: "الهاتف" },
  "contact.address": { en: "Address", ar: "العنوان" },
  "contact.hours": { en: "Business Hours", ar: "ساعات العمل" },
  "contact.hours.value": { en: "Opens daily at 8:00 AM", ar: "يفتح يومياً الساعة 8:00 صباحاً" },
  "form.name": { en: "Your Name *", ar: "اسمك *" },
  "form.phone": { en: "Phone Number *", ar: "رقم الهاتف *" },
  "form.service": { en: "Select Service *", ar: "اختر الخدمة *" },
  "form.location": { en: "Your Location", ar: "موقعك" },
  "form.message": { en: "Additional Details", ar: "تفاصيل إضافية" },
  "form.submit": { en: "Get Free Quote", ar: "احصل على عرض مجاني" },
  "form.sending": { en: "Sending...", ar: "جاري الإرسال..." },
  "form.success": { en: "Thank you! We'll contact you shortly with your free quote.", ar: "شكراً لك! سنتواصل معك قريباً بعرض الأسعار المجاني." },
  "footer.rights": { en: "All rights reserved.", ar: "جميع الحقوق محفوظة." },
  "footer.quicklinks": { en: "Quick Links", ar: "روابط سريعة" },
  "footer.services": { en: "Services", ar: "الخدمات" },
  "footer.contactinfo": { en: "Contact Info", ar: "معلومات الاتصال" },
  "footer.open": { en: "Open daily from 8:00 AM", ar: "مفتوح يومياً من الساعة 8:00 صباحاً" },
  "mobile.call": { en: "Call Now — +965 9674 0889", ar: "اتصل الآن — +965 9674 0889" },
  "about.page.title": { en: "About Us", ar: "من نحن" },
  "about.page.desc": { en: "Learn more about Al Jazeera Qrub and our commitment to cleaning excellence in Kuwait.", ar: "تعرف على الجزيرة قرب والتزامنا بالتميز في التنظيف في الكويت." },
  "about.mission.title": { en: "Our Mission", ar: "مهمتنا" },
  "about.mission.text": { en: "At Al Jazeera Qrub, our mission is to provide the highest quality cleaning services to homes and businesses across Kuwait. We believe that a clean environment promotes health, productivity, and well-being. Every job we take on is an opportunity to exceed expectations and build lasting relationships with our clients.", ar: "في الجزيرة قرب، مهمتنا هي تقديم أعلى جودة لخدمات التنظيف للمنازل والشركات في الكويت. نؤمن بأن البيئة النظيفة تعزز الصحة والإنتاجية والرفاهية. كل عمل نقوم به هو فرصة لتجاوز التوقعات وبناء علاقات دائمة مع عملائنا." },
  "services.page.desc": { en: "Professional cleaning solutions for homes, offices, and commercial spaces across Kuwait.", ar: "حلول تنظيف احترافية للمنازل والمكاتب والمساحات التجارية في الكويت." },
  "reviews.page.title": { en: "Customer Reviews", ar: "تقييمات العملاء" },
  "reviews.page.desc": { en: "See why customers trust Al Jazeera Qrub for their cleaning needs.", ar: "اكتشف لماذا يثق العملاء بالجزيرة قرب لاحتياجاتهم في التنظيف." },
  "reviews.google": { en: "Google Rating", ar: "تقييم جوجل" },
  "reviews.satisfaction": { en: "Satisfaction Rate", ar: "معدل الرضا" },
  "reviews.happy": { en: "Happy Customers", ar: "عملاء سعداء" },
  "reviews.verified": { en: "Verified Reviews", ar: "تقييمات موثقة" },
  "reviews.verified.desc": { en: "All reviews are from real customers who have used our cleaning services. We're proud of our 5-star reputation.", ar: "جميع التقييمات من عملاء حقيقيين استخدموا خدمات التنظيف لدينا. نحن فخورون بسمعتنا ذات الـ 5 نجوم." },
  "contact.page.title": { en: "Contact Us", ar: "اتصل بنا" },
  "contact.page.desc": { en: "Get a free quote or reach out to our team. We're here to help!", ar: "احصل على عرض مجاني أو تواصل مع فريقنا. نحن هنا للمساعدة!" },
  "brochure.download": { en: "Download Brochure", ar: "تحميل الكتيب" },
  "cleaning.excellence": { en: "Cleaning Excellence", ar: "التميز في التنظيف" },
  "cleaning.excellence.desc": { en: "Since establishment, serving Kuwait with pride", ar: "منذ التأسيس، نخدم الكويت بفخر" },
};

const LangContext = createContext<LangContextType | undefined>(undefined);

export const LangProvider = ({ children }: { children: React.ReactNode }) => {
  const [lang, setLang] = useState<Lang>("en");

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === "en" ? "ar" : "en"));
  }, []);

  const t = useCallback(
    (key: string) => translations[key]?.[lang] ?? key,
    [lang]
  );

  const dir = lang === "ar" ? "rtl" : "ltr";

  return (
    <LangContext.Provider value={{ lang, toggleLang, t, dir }}>
      <div dir={dir} className={lang === "ar" ? "font-sans" : ""}>
        {children}
      </div>
    </LangContext.Provider>
  );
};

export const useLang = () => {
  const context = useContext(LangContext);
  if (!context) throw new Error("useLang must be used within LangProvider");
  return context;
};
