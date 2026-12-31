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
import { CheckCircle2, MessageCircle, Phone, Send, Sparkles, X } from "lucide-react";
import { services } from "@/data/services";
import { getWhatsAppUrl, siteConfig } from "@/data/site";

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
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: services[0]?.title ?? "Waterproof Floor SPC",
    location: "",
    details: "",
  });

  const openModal = useCallback((preselectedService?: string) => {
    setSubmitted(false);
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

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  const whatsappPrefill = `Hello! My name is ${formData.name}. I would like to book a FREE site visit for ${formData.service} in ${formData.location || "Doha"}. Phone: ${formData.phone}.${formData.details ? ` Details: ${formData.details}` : ""}`;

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
                  <span className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-highlight">
                    <Sparkles className="h-3.5 w-3.5" />
                    Zero Obligation &bull; Samples Brought to You
                  </span>
                  <h2
                    id="free-visit-modal-title"
                    className="mt-1.5 text-xl font-semibold tracking-[-0.02em] sm:text-2xl"
                  >
                    Book a Free Site Visit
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
                      Free Visit Request Received!
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
                      Thank you,{" "}
                      <span className="font-semibold text-primary">
                        {formData.name}
                      </span>
                      . Our team will contact you shortly to confirm your visit.
                      You can also send your request directly on WhatsApp for an
                      instant reply.
                    </p>

                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={getWhatsAppUrl(whatsappPrefill)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#1fb857]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Send on WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={closeModal}
                        className="rounded-full border border-border px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-primary transition-colors hover:border-primary"
                      >
                        Close
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="modal-name"
                          className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.12em] text-secondary"
                        >
                          Full Name *
                        </label>
                        <input
                          id="modal-name"
                          required
                          type="text"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          placeholder="Your name"
                          className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-primary outline-none transition-colors focus:border-brand focus:bg-white"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="modal-phone"
                          className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.12em] text-secondary"
                        >
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="modal-phone"
                          required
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
                          className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.12em] text-secondary"
                        >
                          Select Service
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
                          {services.map((service) => (
                            <option key={service.slug} value={service.title}>
                              {service.title}
                            </option>
                          ))}
                          <option value="Multiple Services">
                            Multiple Services
                          </option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="modal-location"
                          className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.12em] text-secondary"
                        >
                          Area / Location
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
                          placeholder="e.g. Doha, Lusail, Al Waab"
                          className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-primary outline-none transition-colors focus:border-brand focus:bg-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="modal-details"
                        className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.12em] text-secondary"
                      >
                        Notes (Optional)
                      </label>
                      <textarea
                        id="modal-details"
                        rows={3}
                        value={formData.details}
                        onChange={(e) =>
                          setFormData({ ...formData, details: e.target.value })
                        }
                        placeholder="Room size, preferred visit time, or color ideas..."
                        className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-primary outline-none transition-colors focus:border-brand focus:bg-white"
                      />
                    </div>

                    <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                      <button
                        type="submit"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-[10px] bg-primary px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#fffdf9] transition-colors hover:bg-primary-hover"
                      >
                        <Send className="h-3.5 w-3.5" />
                        <span>Confirm Free Visit</span>
                      </button>

                      <a
                        href={siteConfig.phoneHref}
                        className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-border bg-background px-4 py-3 text-xs font-semibold text-primary transition-colors hover:border-primary"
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
