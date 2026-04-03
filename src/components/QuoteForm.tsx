import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useLang } from "@/contexts/LangContext";

const serviceOptions = [
  "House Cleaning",
  "Office Cleaning",
  "Deep Cleaning",
  "Apartment Cleaning",
  "Commercial Cleaning",
  "Move In/Out Cleaning",
];

const QuoteForm = () => {
  const [loading, setLoading] = useState(false);
  const { t } = useLang();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const name = (formData.get("name") as string).trim();
    const phone = (formData.get("phone") as string).trim();
    const service = formData.get("service") as string;
    const location = (formData.get("location") as string)?.trim() || null;
    const message = (formData.get("message") as string)?.trim() || null;

    if (!name || !phone || !service) {
      setLoading(false);
      return;
    }

    const { error } = await supabase.from("quote_requests").insert({
      name,
      phone,
      service,
      location,
      message,
    });

    setLoading(false);

    if (error) {
      toast.error("Something went wrong. Please try again or call us directly.");
      return;
    }

    toast.success(t("form.success"));
    form.reset();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input name="name" placeholder={t("form.name")} required maxLength={100} className="h-12" />
      <Input name="phone" type="tel" placeholder={t("form.phone")} required maxLength={20} className="h-12" />
      <select
        name="service"
        required
        className="flex h-12 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        defaultValue=""
      >
        <option value="" disabled>{t("form.service")}</option>
        {serviceOptions.map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>
      <Input name="location" placeholder={t("form.location")} maxLength={200} className="h-12" />
      <Textarea name="message" placeholder={t("form.message")} rows={3} maxLength={1000} />
      <Button type="submit" size="lg" className="w-full h-14 text-base font-bold rounded-xl" disabled={loading}>
        {loading ? t("form.sending") : t("form.submit")}
      </Button>
    </form>
  );
};

export default QuoteForm;
