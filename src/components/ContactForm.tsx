"use client";

import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { trackWhatsapp } from "@/lib/analytics";
import { siteConfig } from "@/lib/config";
import { useI18n } from "./I18nProvider";

type ContactErrors = { name?: string; message?: string };

/** Opens WhatsApp with the message prefilled. No data is stored on our server. */
export default function ContactForm() {
  const { dict, locale } = useI18n();
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<ContactErrors>({});

  function submit(e: FormEvent) {
    e.preventDefault();
    const found: ContactErrors = {};
    if (name.trim().length < 2) found.name = dict.contact.formNameError;
    if (message.trim().length < 5)
      found.message = dict.contact.formMessageError;
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    trackWhatsapp({ locale, source: "contact" });
    const text = `${message.trim()}\n\n${name.trim()}`;
    window.open(
      `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <form onSubmit={submit} noValidate className="card p-6 sm:p-8">
      <h2 className="font-display text-2xl font-semibold">
        {dict.contact.formTitle}
      </h2>
      <div className="mt-6 space-y-4">
        <div>
          <label htmlFor="contact-name" className="label">
            {dict.contact.formName}
          </label>
          <input
            id="contact-name"
            required
            minLength={2}
            maxLength={80}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={errors.name ? "field border-red-400/70" : "field"}
            autoComplete="name"
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
          />
          {errors.name && (
            <p
              id="contact-name-error"
              role="alert"
              className="mt-1.5 text-xs text-red-300"
            >
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="contact-message" className="label">
            {dict.contact.formMessage}
          </label>
          <textarea
            id="contact-message"
            required
            minLength={5}
            maxLength={800}
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className={
              errors.message
                ? "field resize-none border-red-400/70"
                : "field resize-none"
            }
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={
              errors.message ? "contact-message-error" : undefined
            }
          />
          {errors.message && (
            <p
              id="contact-message-error"
              role="alert"
              className="mt-1.5 text-xs text-red-300"
            >
              {errors.message}
            </p>
          )}
        </div>
      </div>
      <button type="submit" className="btn-gold mt-6 w-full sm:w-auto">
        <Send className="h-4 w-4" aria-hidden="true" />
        {dict.contact.formSend}
      </button>
      <p id="contact-hint" className="mt-3 text-xs text-white/60">
        {dict.contact.formHint}
      </p>
    </form>
  );
}
