"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2, MessageCircle, Send } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { Button } from "@/components/ui/Button";
import { services } from "@/data/services";
import { getWhatsAppUrl, siteConfig } from "@/data/site";
import { getLocalizedService, uiText } from "@/data/translations";

export function ContactForm() {
  const { lang } = useLanguage();
  const tModal = uiText[lang].modal;
  const tPage = uiText[lang].pages;
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: services[0]?.slug ?? "waterproof-floor-spc",
    location: "",
    details: "",
  });

  const selectedServiceObj = services.find((s) => s.slug === formData.service);
  const selectedServiceLabel = selectedServiceObj
    ? getLocalizedService(selectedServiceObj, lang).title
    : tModal.multipleServices;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const payload = new FormData();
      payload.append(
        "_subject",
        `New Contact Form Inquiry — ${selectedServiceLabel} (${formData.name})`
      );
      payload.append("_template", "table");
      payload.append("_captcha", "false");
      payload.append("Source", "Contact Page Form");
      payload.append("Name", formData.name);
      payload.append("Phone", formData.phone);
      payload.append("Service", selectedServiceLabel);
      payload.append("Location", formData.location || "Qatar");
      payload.append("Details", formData.details || "N/A");
      payload.append("Language", lang === "ar" ? "Arabic" : "English");

      const response = await fetch(
        `https://formsubmit.co/ajax/${siteConfig.formRecipientEmail}`,
        {
          method: "POST",
          headers: {
            Accept: "application/json",
          },
          body: payload,
        }
      );

      const data = await response.json().catch(() => ({}));
      const msg = typeof data?.message === "string" ? data.message : "";
      const isSuccess =
        data?.success === "true" ||
        data?.success === true ||
        (response.ok && !msg.toLowerCase().includes("error"));

      if (isSuccess || msg.toLowerCase().includes("activat")) {
        setSubmitted(true);
      } else {
        throw new Error(msg || "Failed to send");
      }
    } catch {
      try {
        const form = document.createElement("form");
        form.method = "POST";
        form.action = `https://formsubmit.co/${siteConfig.formRecipientEmail}`;
        form.target = "formsubmit_hidden_iframe";
        form.style.display = "none";

        let iframe = document.getElementById(
          "formsubmit_hidden_iframe"
        ) as HTMLIFrameElement | null;
        if (!iframe) {
          iframe = document.createElement("iframe");
          iframe.id = "formsubmit_hidden_iframe";
          iframe.name = "formsubmit_hidden_iframe";
          iframe.style.display = "none";
          document.body.appendChild(iframe);
        }

        const fields: Record<string, string> = {
          _subject: `New Contact Form Inquiry — ${selectedServiceLabel} (${formData.name})`,
          _template: "table",
          _captcha: "false",
          Source: "Contact Page Form",
          Name: formData.name,
          Phone: formData.phone,
          Service: selectedServiceLabel,
          Location: formData.location || "Qatar",
          Details: formData.details || "N/A",
          Language: lang === "ar" ? "Arabic" : "English",
        };

        Object.entries(fields).forEach(([key, value]) => {
          const input = document.createElement("input");
          input.type = "hidden";
          input.name = key;
          input.value = value;
          form.appendChild(input);
        });

        document.body.appendChild(form);
        form.submit();
        document.body.removeChild(form);
        setSubmitted(true);
      } catch {
        setErrorMsg(
          lang === "ar"
            ? "حدث خطأ أثناء إرسال الطلب. يرجى المحاولة مرة أخرى أو التواصل عبر واتساب."
            : "Could not send request right now. Please try again or reach us on WhatsApp."
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  if (submitted) {
    const whatsappPrefill =
      lang === "ar"
        ? `مرحباً! اسمي ${formData.name}. أرغب بحجز زيارة معاينة مجانية لخدمة ${selectedServiceLabel} في ${formData.location || "قطر"}. رقم الهاتف: ${formData.phone}.${formData.details ? ` ملاحظات: ${formData.details}` : ""}`
        : `Hello! My name is ${formData.name}. I requested a free inspection for ${selectedServiceLabel} in ${formData.location || "Qatar"}. Phone: ${formData.phone}. Details: ${formData.details}`;

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-3xl border border-brand/30 bg-surface p-8 text-center sm:p-10"
      >
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand/15 text-brand-dark">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="text-2xl font-semibold text-foreground">
          {tModal.successTitle}
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted">
          {tModal.successDesc1}{" "}
          <span className="font-semibold text-foreground">{formData.name}</span>
          . {tModal.successDesc2}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button
            href={getWhatsAppUrl(whatsappPrefill)}
            variant="whatsapp"
            external
          >
            <MessageCircle className="h-4 w-4" />
            <span>{tModal.sendWhatsapp}</span>
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => setSubmitted(false)}
          >
            {tPage.formAnother}
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-border bg-white p-6 shadow-sm sm:p-8"
    >
      <h3 className="text-2xl font-semibold text-foreground">
        {tPage.formTitle}
      </h3>
      <p className="mt-1.5 text-sm text-muted">{tPage.formDesc}</p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="mb-1.5 block text-xs font-semibold text-foreground/80"
          >
            {tModal.nameLabel}
          </label>
          <input
            id="name"
            required
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder={tModal.namePlaceholder}
            className="w-full rounded-xl border border-border bg-surface/50 px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-brand focus:bg-white"
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="mb-1.5 block text-xs font-semibold text-foreground/80"
          >
            {tModal.phoneLabel}
          </label>
          <input
            id="phone"
            required
            dir="ltr"
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="+974 XXXX XXXX"
            className="w-full rounded-xl border border-border bg-surface/50 px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-brand focus:bg-white"
          />
        </div>

        <div>
          <label
            htmlFor="service"
            className="mb-1.5 block text-xs font-semibold text-foreground/80"
          >
            {tModal.serviceLabel}
          </label>
          <select
            id="service"
            value={formData.service}
            onChange={(e) =>
              setFormData({ ...formData, service: e.target.value })
            }
            className="w-full rounded-xl border border-border bg-surface/50 px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-brand focus:bg-white"
          >
            {services.map((service) => {
              const loc = getLocalizedService(service, lang);
              return (
                <option key={service.slug} value={service.slug}>
                  {loc.title}
                </option>
              );
            })}
            <option value="multiple">{tModal.multipleServices}</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="location"
            className="mb-1.5 block text-xs font-semibold text-foreground/80"
          >
            {tModal.locationLabel}
          </label>
          <input
            id="location"
            type="text"
            value={formData.location}
            onChange={(e) =>
              setFormData({ ...formData, location: e.target.value })
            }
            placeholder={tModal.locationPlaceholder}
            className="w-full rounded-xl border border-border bg-surface/50 px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-brand focus:bg-white"
          />
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="details"
          className="mb-1.5 block text-xs font-semibold text-foreground/80"
        >
          {tModal.notesLabel}
        </label>
        <textarea
          id="details"
          rows={4}
          value={formData.details}
          onChange={(e) =>
            setFormData({ ...formData, details: e.target.value })
          }
          placeholder={tModal.notesPlaceholder}
          className="w-full rounded-xl border border-border bg-surface/50 px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-brand focus:bg-white"
        />
      </div>

      {errorMsg && (
        <p className="mt-4 rounded-xl border border-brand/40 bg-surface-muted px-4 py-3 text-xs font-medium text-primary">
          {errorMsg}
        </p>
      )}

      <div className="mt-6">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full sm:w-auto"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Send className="h-4 w-4" />
          )}
          <span>
            {isSubmitting
              ? lang === "ar"
                ? "جاري الإرسال..."
                : "Sending..."
              : tPage.formSubmit}
          </span>
        </Button>
      </div>
    </form>
  );
}
