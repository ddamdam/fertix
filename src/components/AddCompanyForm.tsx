"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { ContractorType, PortfolioPhoto } from "@/lib/types";
import { CATEGORY_TREE, CITIES, CONTRACTOR_TYPES } from "@/lib/data";
import { getSubcategoriesForCategory } from "@/lib/categories";
import { PortfolioUploader } from "@/components/PortfolioUploader";
import { generateId, saveCompany } from "@/lib/storage";

const fieldClass =
  "w-full border border-fertix-border bg-white px-3 py-2.5 text-sm transition-colors placeholder:text-fertix-muted hover:border-fertix-black";

export function AddCompanyForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [type, setType] = useState<ContractorType>("firma");
  const [categoryId, setCategoryId] = useState(CATEGORY_TREE[0].id);
  const [subcategoryIds, setSubcategoryIds] = useState<string[]>([]);
  const [city, setCity] = useState(CITIES[0]);
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [description, setDescription] = useState("");
  const [portfolio, setPortfolio] = useState<PortfolioPhoto[]>([]);
  const [error, setError] = useState("");

  const availableSubcategories = getSubcategoriesForCategory(categoryId);

  function handleCategoryChange(nextCategoryId: string) {
    setCategoryId(nextCategoryId);
    setSubcategoryIds([]);
    setPortfolio([]);
  }

  function toggleSubcategory(id: string) {
    setSubcategoryIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((s) => s !== id)
        : [...prev, id];

      if (!next.includes(id)) {
        setPortfolio((photos) =>
          photos.filter((p) => p.subcategoryId !== id)
        );
      }

      return next;
    });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!name.trim() || !phone.trim() || !description.trim()) {
      setError("Nazwa, telefon i opis są wymagane.");
      return;
    }

    if (subcategoryIds.length === 0) {
      setError("Wybierz co najmniej jedną podkategorię usług.");
      return;
    }

    const id = generateId();

    saveCompany({
      id,
      name: name.trim(),
      type,
      categoryId,
      subcategoryIds,
      city,
      phone: phone.trim(),
      email: email.trim(),
      description: description.trim(),
      portfolio,
      rating: 0,
      reviewCount: 0,
      verified: false,
      createdAt: new Date().toISOString().slice(0, 10),
    });

    router.push(`/firma/${id}`);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="space-y-5">
        <div>
          <label htmlFor="add-name" className="mb-1 block text-sm font-medium">
            Nazwa firmy / imię i nazwisko
          </label>
          <input
            id="add-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={fieldClass}
            placeholder="RemontPro Sp. z o.o."
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="add-type" className="mb-1 block text-sm font-medium">
              Typ wykonawcy
            </label>
            <select
              id="add-type"
              value={type}
              onChange={(e) => setType(e.target.value as ContractorType)}
              className={fieldClass}
            >
              {CONTRACTOR_TYPES.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="add-city" className="mb-1 block text-sm font-medium">
              Miasto
            </label>
            <select
              id="add-city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className={fieldClass}
            >
              {CITIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="add-category" className="mb-1 block text-sm font-medium">
            Kategoria główna
          </label>
          <select
            id="add-category"
            value={categoryId}
            onChange={(e) => handleCategoryChange(e.target.value)}
            className={fieldClass}
          >
            {CATEGORY_TREE.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        <fieldset>
          <legend className="mb-2 text-sm font-medium">
            Podkategorie usług
          </legend>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {availableSubcategories.map((sub) => (
              <label
                key={sub.id}
                className="flex cursor-pointer items-center gap-2 border border-fertix-border px-3 py-2.5 text-sm transition-colors hover:border-fertix-black has-[:checked]:border-fertix-black has-[:checked]:bg-fertix-black has-[:checked]:text-white"
              >
                <input
                  type="checkbox"
                  checked={subcategoryIds.includes(sub.id)}
                  onChange={() => toggleSubcategory(sub.id)}
                  className="sr-only"
                />
                {sub.label}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="add-phone" className="mb-1 block text-sm font-medium">
              Telefon
            </label>
            <input
              id="add-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={fieldClass}
              placeholder="+48 500 000 000"
            />
          </div>

          <div>
            <label htmlFor="add-email" className="mb-1 block text-sm font-medium">
              E-mail{" "}
              <span className="font-normal text-fertix-muted">(opcjonalnie)</span>
            </label>
            <input
              id="add-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={fieldClass}
              placeholder="kontakt@firma.pl"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="add-description"
            className="mb-1 block text-sm font-medium"
          >
            Opis usług
          </label>
          <textarea
            id="add-description"
            required
            rows={5}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className={fieldClass}
            placeholder="Krótko opisz czym się zajmujesz, doświadczenie, obszar działania…"
          />
        </div>
      </div>

      <div>
        <h2 className="mb-1 text-sm font-medium uppercase tracking-wide">
          Portfolio zdjęć
        </h2>
        <p className="mb-4 text-sm text-fertix-muted">
          Dodaj zdjęcia realizacji osobno dla każdej podkategorii. Max 6 zdjęć
          na podkategorię.
        </p>
        <PortfolioUploader
          categoryId={categoryId}
          subcategoryIds={subcategoryIds}
          portfolio={portfolio}
          onPortfolioChange={setPortfolio}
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
        Opublikuj profil
      </button>
    </form>
  );
}
