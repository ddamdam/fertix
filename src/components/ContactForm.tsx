"use client";

import { useState } from "react";
import type { Company } from "@/lib/types";
import { submitContactAction } from "@/app/actions/company-actions";

interface ContactFormProps {
  company: Company;
}

const fieldClass =
  "w-full border border-fertix-border bg-white px-3 py-2.5 text-sm transition-colors placeholder:text-fertix-muted hover:border-fertix-black";

export function ContactForm({ company }: ContactFormProps) {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!message.trim()) {
      setError("Wiadomość jest wymagana.");
      return;
    }

    if (!email.trim() && !phone.trim()) {
      setError("Podaj e-mail lub numer telefonu.");
      return;
    }

    setSubmitting(true);

    const result = await submitContactAction({
      companyId: company.id,
      companyName: company.name,
      email: email.trim(),
      phone: phone.trim(),
      message: message.trim(),
    });

    setSubmitting(false);

    if (!result.ok) {
      setError(result.error ?? "Nie udało się wysłać wiadomości.");
      return;
    }

    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="border border-fertix-black p-6">
        <p className="font-medium">Wiadomość wysłana</p>
        <p className="mt-2 text-sm text-fertix-muted">
          {company.name} otrzyma Twoje zapytanie.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-email"
            className="mb-1 block text-sm font-medium"
          >
            E-mail
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={fieldClass}
            placeholder="jan@example.com"
          />
        </div>
        <div>
          <label
            htmlFor="contact-phone"
            className="mb-1 block text-sm font-medium"
          >
            Telefon
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={fieldClass}
            placeholder="+48 500 000 000"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1 block text-sm font-medium"
        >
          Wiadomość
        </label>
        <textarea
          id="contact-message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={fieldClass}
          placeholder="Opisz czego potrzebujesz…"
        />
      </div>

      {error && (
        <p className="text-sm text-fertix-accent" role="alert">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full border border-fertix-black bg-fertix-black py-2.5 text-sm font-medium text-white transition-colors hover:bg-transparent hover:text-fertix-black disabled:opacity-50 sm:w-auto sm:px-8"
      >
        {submitting ? "Wysyłanie…" : "Wyślij zapytanie"}
      </button>
    </form>
  );
}
