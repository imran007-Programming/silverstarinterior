"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { Button } from "@/components/ui/Button";
import { services } from "@/data/services";
import { getWhatsAppUrl } from "@/data/site";
import { getLocalizedService, uiText } from "@/data/translations";

export function ContactForm() {
  const { lang } = useLanguage();
  const tModal = uiText[lang].modal;
  const tPage = uiText[lang].pages;
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: services[0]?.slug ?? "waterproof-floor-spc",
    location: "",
    details: "",
  });

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  const selectedServiceObj = services.find((s) => s.slug === formData.service);
  const selectedServiceLabel = selectedServiceObj
    ? getLocalizedService(selectedServiceObj, lang).title
    : tModal.multipleServices;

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

      <div className="mt-6">
        <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto">
          <Send className="h-4 w-4" />
          <span>{tPage.formSubmit}</span>
        </Button>
      </div>
    </form>
  );
}
