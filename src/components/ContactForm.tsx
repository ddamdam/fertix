"use client";

import { useState } from "react";
import type { Company } from "@/lib/types";
import { generateId, saveContactSubmission } from "@/lib/storage";

interface ContactFormProps {
  company: Company;
}

const fieldClass =
  "w-full border border-fertix-border bg-white px-3 py-2.5 text-sm transition-colors placeholder:text-fertix-muted hover:border-fertix-black";

export function ContactForm({ company }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!name.trim() || !message.trim()) {
      setError("Imię i wiadomość są wymagane.");
      return;
    }

    if (!email.trim() && !phone.trim()) {
      setError("Podaj e-mail lub numer telefonu.");
      return;
    }

    saveContactSubmission({
      id: generateId(),
      companyId: company.id,
      companyName: company.name,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      message: message.trim(),
      createdAt: new Date().toISOString(),
    });

    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="border border-fertix-black p-6">
        <p className="font-medium">Wiadomość wysłana</p>
        <p className="mt-2 text-sm text-fertix-muted">
          {company.name} otrzyma Twoje zapytanie. W wersji produkcyjnej
          trafi też na e-mail wykonawcy — na razie zapisujemy je lokalnie
          (test).
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="contact-name" className="mb-1 block text-sm font-medium">
          Imię i nazwisko
        </label>
        <input
          id="contact-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={fieldClass}
          placeholder="Jan Kowalski"
        />
      </div>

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
        className="w-full border border-fertix-black bg-fertix-black py-2.5 text-sm font-medium text-white transition-colors hover:bg-transparent hover:text-fertix-black sm:w-auto sm:px-8"
      >
        Wyślij zapytanie
      </button>
    </form>
  );
}
