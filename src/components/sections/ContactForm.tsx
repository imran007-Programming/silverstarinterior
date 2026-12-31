"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { services } from "@/data/services";
import { getWhatsAppUrl } from "@/data/site";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: services[0]?.title ?? "Sofa Repair & Upholstery",
    location: "",
    details: "",
  });

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    const whatsappPrefill = `Hello! My name is ${formData.name}. I requested a free inspection for ${formData.service} in ${formData.location || "my area"}. Phone: ${formData.phone}. Details: ${formData.details}`;

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-3xl border border-brand/30 bg-surface p-8 text-center sm:p-10"
      >
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand/15 text-brand-dark">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="font-serif text-2xl font-semibold text-foreground">
          Inspection Request Received!
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted">
          Thank you, <span className="font-semibold text-foreground">{formData.name}</span>.
          Our team will contact you shortly to confirm your free site visit. For
          an immediate response, send your details directly on WhatsApp.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button
            href={getWhatsAppUrl(whatsappPrefill)}
            variant="whatsapp"
            external
          >
            <MessageCircle className="h-4 w-4" />
            <span>Send on WhatsApp</span>
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => setSubmitted(false)}
          >
            Submit Another Request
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
      <h3 className="font-serif text-2xl font-semibold text-foreground">
        Book Your Free Site Inspection
      </h3>
      <p className="mt-1.5 text-sm text-muted">
        Fill out the form below and we will get back to you within a few hours.
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-foreground/80"
          >
            Full Name *
          </label>
          <input
            id="name"
            required
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Your name"
            className="w-full rounded-xl border border-border bg-surface/50 px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-brand focus:bg-white"
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-foreground/80"
          >
            Phone / WhatsApp *
          </label>
          <input
            id="phone"
            required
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
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-foreground/80"
          >
            Service Needed
          </label>
          <select
            id="service"
            value={formData.service}
            onChange={(e) =>
              setFormData({ ...formData, service: e.target.value })
            }
            className="w-full rounded-xl border border-border bg-surface/50 px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-brand focus:bg-white"
          >
            {services.map((service) => (
              <option key={service.slug} value={service.title}>
                {service.title}
              </option>
            ))}
            <option value="Multiple / Full Home Decor">
              Multiple / Full Home Decor
            </option>
          </select>
        </div>

        <div>
          <label
            htmlFor="location"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-foreground/80"
          >
            Area / City
          </label>
          <input
            id="location"
            type="text"
            value={formData.location}
            onChange={(e) =>
              setFormData({ ...formData, location: e.target.value })
            }
            placeholder="e.g. Doha, Lusail, Al Waab"
            className="w-full rounded-xl border border-border bg-surface/50 px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-brand focus:bg-white"
          />
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="details"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-foreground/80"
        >
          Project Details
        </label>
        <textarea
          id="details"
          rows={4}
          value={formData.details}
          onChange={(e) =>
            setFormData({ ...formData, details: e.target.value })
          }
          placeholder="Tell us about your room, sofa set, curtains, or wall dimensions..."
          className="w-full rounded-xl border border-border bg-surface/50 px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-brand focus:bg-white"
        />
      </div>

      <div className="mt-6">
        <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto">
          <Send className="h-4 w-4" />
          <span>Request Free Inspection</span>
        </Button>
      </div>
    </form>
  );
}
