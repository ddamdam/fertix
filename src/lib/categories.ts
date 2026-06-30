export interface Subcategory {
  id: string;
  label: string;
}

export interface CategoryGroup {
  id: string;
  label: string;
  subcategories: Subcategory[];
}

export const CATEGORY_TREE: CategoryGroup[] = [
  {
    id: "remonty-wykonczenia",
    label: "Remonty i wykończenia",
    subcategories: [
      { id: "remont-lazienki", label: "Remont łazienki" },
      { id: "remont-kuchni", label: "Remont kuchni" },
      { id: "remont-mieszkania", label: "Remont całego mieszkania" },
      { id: "malowanie", label: "Malowanie ścian i sufitów" },
      { id: "gladzie-tynki", label: "Gładzie i tynki" },
      { id: "plytki", label: "Układanie płytek" },
      { id: "sufity", label: "Sufity podwieszane" },
      { id: "podlogi", label: "Panele, parkiet, wykładziny" },
    ],
  },
  {
    id: "drzwi-okna",
    label: "Drzwi i okna",
    subcategories: [
      { id: "drzwi-wewnetrzne", label: "Drzwi wewnętrzne" },
      { id: "drzwi-zewnetrzne", label: "Drzwi zewnętrzne" },
      { id: "okna-pcv", label: "Okna PCV" },
      { id: "okna-drewniane", label: "Okna drewniane" },
      { id: "rolety", label: "Rolety i żaluzje" },
      { id: "serwis-okien", label: "Serwis i regulacja okien" },
    ],
  },
  {
    id: "hydraulika",
    label: "Hydraulika",
    subcategories: [
      { id: "instalacje-wodkan", label: "Instalacje wod-kan" },
      { id: "hydraulika-awarie", label: "Awarie i naprawy" },
      { id: "bialy-montaz", label: "Biały montaż łazienki" },
      { id: "ogrzewanie-podlogowe", label: "Ogrzewanie podłogowe" },
      { id: "kotly-pompy", label: "Kotły i pompy ciepła" },
      { id: "odplywy-kanalizacja", label: "Odprowadzenie wody i kanalizacja" },
    ],
  },
  {
    id: "elektryka",
    label: "Elektryka",
    subcategories: [
      { id: "instalacje-elektryczne", label: "Instalacje elektryczne" },
      { id: "oswietlenie", label: "Oświetlenie LED" },
      { id: "smart-home", label: "Inteligentny dom" },
      { id: "fotowoltaika", label: "Fotowoltaika i panele" },
      { id: "elektryka-awarie", label: "Awarie i naprawy" },
      { id: "domofony", label: "Domofony i wideodomofony" },
    ],
  },
  {
    id: "klimatyzacja-wentylacja",
    label: "Klimatyzacja i wentylacja",
    subcategories: [
      { id: "montaz-klimatyzacji", label: "Montaż klimatyzacji" },
      { id: "serwis-klimatyzacji", label: "Serwis klimatyzacji" },
      { id: "rekuperacja", label: "Rekuperacja" },
      { id: "kominy-piece", label: "Kominy i piece" },
    ],
  },
  {
    id: "dach-elewacja",
    label: "Dach i elewacja",
    subcategories: [
      { id: "naprawa-dachu", label: "Naprawa i wymiana dachu" },
      { id: "ocieplenie", label: "Ocieplenie elewacji" },
      { id: "rynny", label: "Rynny i obróbki blacharskie" },
      { id: "dachowka-blacha", label: "Dachówka i blachodachówka" },
    ],
  },
  {
    id: "ogrod-zewnatrz",
    label: "Ogród i zewnątrz",
    subcategories: [
      { id: "kostka-brukowa", label: "Kostka brukowa i chodniki" },
      { id: "ogrodzenia", label: "Ogrodzenia i bramy" },
      { id: "tarasy", label: "Tarasy i konstrukcje drewniane" },
      { id: "nawadnianie", label: "Nawadnianie ogrodu" },
      { id: "zielone-ogrody", label: "Projektowanie i pielęgnacja" },
    ],
  },
  {
    id: "stolarka-meblowa",
    label: "Stolarka i zabudowy",
    subcategories: [
      { id: "kuchnie-na-wymiar", label: "Kuchnie na wymiar" },
      { id: "szafy-zabudowy", label: "Szafy i zabudowy" },
      { id: "schody-drewniane", label: "Schody drewniane" },
      { id: "blaty", label: "Blaty i parapety" },
    ],
  },
  {
    id: "sprzatanie-porzadek",
    label: "Sprzątanie i porządek",
    subcategories: [
      { id: "sprzatanie-po-remoncie", label: "Sprzątanie po remoncie" },
      { id: "sprzatanie-mieszkan", label: "Sprzątanie mieszkań" },
      { id: "mycie-okien", label: "Mycie okien" },
      { id: "usuwanie-graffiti", label: "Usuwanie zabrudzeń i graffiti" },
    ],
  },
  {
    id: "zlota-raczka",
    label: "Złota rączka",
    subcategories: [
      { id: "montaz-mebli", label: "Montaż mebli i półek" },
      { id: "drobne-naprawy", label: "Drobne naprawy domowe" },
      { id: "montaz-agd", label: "Montaż AGD" },
      { id: "naprawy-mieszane", label: "Hydraulika / elektryka drobna" },
      { id: "inne-uslugi", label: "Inne drobne usługi" },
    ],
  },
];

export const CATEGORY_EMOJI: Record<string, string> = {
  "remonty-wykonczenia": "🔨",
  "drzwi-okna": "🚪",
  hydraulika: "🚿",
  elektryka: "⚡",
  "klimatyzacja-wentylacja": "❄️",
  "dach-elewacja": "🏠",
  "ogrod-zewnatrz": "🌿",
  "stolarka-meblowa": "🪚",
  "sprzatanie-porzadek": "🧹",
  "zlota-raczka": "🔧",
};

export function getCategoryEmoji(categoryId: string): string {
  return CATEGORY_EMOJI[categoryId] ?? "📁";
}

const LEGACY_CATEGORY_MAP: Record<string, string> = {
  remonty: "remonty-wykonczenia",
  "drzwi-okna": "drzwi-okna",
  hydraulika: "hydraulika",
  elektryka: "elektryka",
  "zlota-raczka": "zlota-raczka",
};

export function getCategoryById(id: string): CategoryGroup | undefined {
  return CATEGORY_TREE.find((c) => c.id === id);
}

export function getSubcategoryById(
  subcategoryId: string
): { subcategory: Subcategory; category: CategoryGroup } | undefined {
  for (const category of CATEGORY_TREE) {
    const subcategory = category.subcategories.find((s) => s.id === subcategoryId);
    if (subcategory) return { subcategory, category };
  }
  return undefined;
}

export function getSubcategoryLabel(subcategoryId: string): string {
  return getSubcategoryById(subcategoryId)?.subcategory.label ?? subcategoryId;
}

export function getCategoryLabel(categoryId: string): string {
  return getCategoryById(categoryId)?.label ?? categoryId;
}

export function getSubcategoriesForCategory(categoryId: string): Subcategory[] {
  return getCategoryById(categoryId)?.subcategories ?? [];
}

export function migrateLegacyCategory(legacy: string): string {
  return LEGACY_CATEGORY_MAP[legacy] ?? legacy;
}

export function formatCategoryPath(
  categoryId: string,
  subcategoryIds: string[]
): string {
  const categoryLabel = getCategoryLabel(categoryId);
  if (subcategoryIds.length === 0) return categoryLabel;

  const labels = subcategoryIds
    .slice(0, 2)
    .map((id) => getSubcategoryLabel(id));

  const suffix =
    subcategoryIds.length > 2
      ? ` +${subcategoryIds.length - 2}`
      : "";

  return `${categoryLabel} · ${labels.join(", ")}${suffix}`;
}
