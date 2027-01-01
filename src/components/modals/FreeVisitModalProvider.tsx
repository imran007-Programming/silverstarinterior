"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Loader2, MessageCircle, Phone, Send, Sparkles, X } from "lucide-react";
import { AnimateShine } from "@/components/animations/AnimateShine";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { services } from "@/data/services";
import { getWhatsAppUrl, siteConfig } from "@/data/site";
import { getLocalizedService, uiText } from "@/data/translations";

interface FreeVisitModalContextValue {
  openModal: (preselectedService?: string) => void;
  closeModal: () => void;
}

const FreeVisitModalContext = createContext<FreeVisitModalContextValue>({
  openModal: () => {},
  closeModal: () => {},
});

export function useFreeVisitModal() {
  return useContext(FreeVisitModalContext);
}

export function FreeVisitModalProvider({ children }: { children: ReactNode }) {
  const { lang } = useLanguage();
  const t = uiText[lang].modal;
  const [isOpen, setIsOpen] = useState(false);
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

  const openModal = useCallback((preselectedService?: string) => {
    setSubmitted(false);
    setErrorMsg("");
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, service: preselectedService }));
    }
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") closeModal();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closeModal]);

  const selectedServiceObj = services.find((s) => s.slug === formData.service);
  const selectedServiceLabel = selectedServiceObj
    ? getLocalizedService(selectedServiceObj, lang).title
    : t.multipleServices;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const payload = new FormData();
      payload.append(
        "_subject",
        `New Free Visit Request — ${selectedServiceLabel} (${formData.name})`
      );
      payload.append("_template", "table");
      payload.append("_captcha", "false");
      payload.append("Source", "Book Free Visit Modal");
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
      // Fallback: submit via hidden form POST if AJAX CORS is blocked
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
          _subject: `New Free Visit Request — ${selectedServiceLabel} (${formData.name})`,
          _template: "table",
          _captcha: "false",
          Source: "Book Free Visit Modal",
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

  const whatsappPrefill =
    lang === "ar"
      ? `مرحباً! اسمي ${formData.name}. أرغب بحجز زيارة معاينة مجانية لخدمة ${selectedServiceLabel} في ${formData.location || "قطر"}. رقم الهاتف: ${formData.phone}.${formData.details ? ` ملاحظات: ${formData.details}` : ""}`
      : `Hello! My name is ${formData.name}. I would like to book a FREE site visit for ${selectedServiceLabel} in ${formData.location || "Qatar"}. Phone: ${formData.phone}.${formData.details ? ` Details: ${formData.details}` : ""}`;

  return (
    <FreeVisitModalContext.Provider value={{ openModal, closeModal }}>
      {children}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#16110c]/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="free-visit-modal-title"
              className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-border bg-surface shadow-2xl"
            >
              {/* Top Espresso Header Bar */}
              <div className="flex items-start justify-between gap-4 bg-primary px-6 py-5 text-[#fffaf4]">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.06em] text-highlight">
                    <Sparkles className="h-3.5 w-3.5" />
                    {t.badge}
                  </span>
                  <h2
                    id="free-visit-modal-title"
                    className="mt-1.5 text-xl font-semibold tracking-[-0.02em] sm:text-2xl"
                  >
                    {t.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close modal"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-[#fffaf4] transition-colors hover:border-highlight hover:bg-highlight hover:text-primary"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-7">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-4 text-center"
                  >
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-surface-faq text-secondary">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <h3 className="text-xl font-semibold tracking-[-0.02em] text-primary">
                      {t.successTitle}
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
                      {t.successDesc1}{" "}
                      <span className="font-semibold text-primary">
                        {formData.name}
                      </span>
                      . {t.successDesc2}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={getWhatsAppUrl(whatsappPrefill)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-xs font-semibold text-primary transition-colors hover:bg-highlight-bright"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>{t.sendWhatsapp}</span>
                      </a>
                      <button
                        type="button"
                        onClick={closeModal}
                        className="rounded-full border border-border px-5 py-2.5 text-xs font-semibold text-primary transition-colors hover:border-primary"
                      >
                        {t.close}
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="modal-name"
                          className="mb-1.5 block text-[11px] font-semibold text-secondary"
                        >
                          {t.nameLabel}
                        </label>
                        <input
                          id="modal-name"
                          required
                          type="text"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          placeholder={t.namePlaceholder}
                          className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-primary outline-none transition-colors focus:border-brand focus:bg-white"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="modal-phone"
                          className="mb-1.5 block text-[11px] font-semibold text-secondary"
                        >
                          {t.phoneLabel}
                        </label>
                        <input
                          id="modal-phone"
                          required
                          dir="ltr"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          placeholder="+974 XXXX XXXX"
                          className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-primary outline-none transition-colors focus:border-brand focus:bg-white"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="modal-service"
                          className="mb-1.5 block text-[11px] font-semibold text-secondary"
                        >
                          {t.serviceLabel}
                        </label>
                        <select
                          id="modal-service"
                          value={formData.service}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              service: e.target.value,
                            })
                          }
                          className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-primary outline-none transition-colors focus:border-brand focus:bg-white"
                        >
                          {services.map((service) => {
                            const loc = getLocalizedService(service, lang);
                            return (
                              <option key={service.slug} value={service.slug}>
                                {loc.title}
                              </option>
                            );
                          })}
                          <option value="multiple">{t.multipleServices}</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="modal-location"
                          className="mb-1.5 block text-[11px] font-semibold text-secondary"
                        >
                          {t.locationLabel}
                        </label>
                        <input
                          id="modal-location"
                          type="text"
                          value={formData.location}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              location: e.target.value,
                            })
                          }
                          placeholder={t.locationPlaceholder}
                          className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-primary outline-none transition-colors focus:border-brand focus:bg-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="modal-details"
                        className="mb-1.5 block text-[11px] font-semibold text-secondary"
                      >
                        {t.notesLabel}
                      </label>
                      <textarea
                        id="modal-details"
                        rows={3}
                        value={formData.details}
                        onChange={(e) =>
                          setFormData({ ...formData, details: e.target.value })
                        }
                        placeholder={t.notesPlaceholder}
                        className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-primary outline-none transition-colors focus:border-brand focus:bg-white"
                      />
                    </div>

                    {errorMsg && (
                      <p className="rounded-xl border border-brand/40 bg-surface-muted px-3.5 py-2.5 text-xs font-medium text-primary">
                        {errorMsg}
                      </p>
                    )}

                    <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="relative inline-flex flex-1 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-[10px] bg-primary px-5 py-3 text-xs font-semibold text-[#fffdf9] transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-70"
                      >
                        <AnimateShine tone="gold" />
                        {isSubmitting ? (
                          <Loader2 className="relative z-10 h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Send className="relative z-10 h-3.5 w-3.5" />
                        )}
                        <span className="relative z-10">
                          {isSubmitting
                            ? lang === "ar"
                              ? "جاري الإرسال..."
                              : "Sending..."
                            : t.submit}
                        </span>
                      </button>

                      <a
                        href={siteConfig.phoneHref}
                        dir="ltr"
                        className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-border bg-background px-4 py-3 text-xs font-bold text-primary transition-colors hover:border-primary"
                      >
                        <Phone className="h-3.5 w-3.5 text-brand" />
                        <span>{siteConfig.phoneDisplay}</span>
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </FreeVisitModalContext.Provider>
  );
}
