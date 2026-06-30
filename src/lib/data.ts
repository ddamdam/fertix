import type { Company } from "./types";

export { CATEGORY_TREE } from "./categories";
export {
  getCategoryById,
  getSubcategoryById,
  getSubcategoryLabel,
  getCategoryLabel,
  getSubcategoriesForCategory,
  formatCategoryPath,
} from "./categories";

export const CITIES = [
  "Warszawa",
  "Kraków",
  "Wrocław",
  "Poznań",
  "Gdańsk",
  "Łódź",
  "Katowice",
  "Lublin",
  "Szczecin",
  "Bydgoszcz",
];

export const CONTRACTOR_TYPES = [
  { value: "firma", label: "Firma" },
  { value: "zlota-raczka", label: "Złota rączka" },
];

function photo(
  id: string,
  subcategoryId: string,
  seed: number,
  caption?: string
) {
  return {
    id,
    subcategoryId,
    src: `https://picsum.photos/seed/fertix-${seed}/800/600`,
    caption,
  };
}

export const MOCK_COMPANIES: Company[] = [
  {
    id: "1",
    name: "RemontPro Sp. z o.o.",
    type: "firma",
    categoryId: "remonty-wykonczenia",
    subcategoryIds: ["remont-lazienki", "remont-kuchni", "remont-mieszkania"],
    city: "Warszawa",
    phone: "+48 22 123 45 67",
    email: "kontakt@remontpro.pl",
    description:
      "Kompleksowe remonty mieszkań i domów. Łazienki, kuchnie, adaptacje poddaszy. 15 lat doświadczenia na rynku warszawskim.",
    portfolio: [
      photo("p1-1", "remont-lazienki", 101, "Łazienka 8 m², Wola"),
      photo("p1-2", "remont-lazienki", 102, "Prysznic walk-in"),
      photo("p1-3", "remont-kuchni", 103, "Kuchnia w zabudowie"),
    ],
    rating: 4.8,
    reviewCount: 47,
    verified: true,
    createdAt: "2024-01-15",
  },
  {
    id: "2",
    name: "DrzwiMaster",
    type: "firma",
    categoryId: "drzwi-okna",
    subcategoryIds: ["drzwi-wewnetrzne", "drzwi-zewnetrzne", "okna-pcv"],
    city: "Poznań",
    phone: "+48 61 234 56 78",
    email: "biuro@drzwimaster.pl",
    description:
      "Montaż drzwi wewnętrznych i zewnętrznych, okien PCV i drewnianych. Pomiar i wycena gratis.",
    portfolio: [
      photo("p2-1", "drzwi-wewnetrzne", 201, "4 drzwi w mieszkaniu"),
      photo("p2-2", "okna-pcv", 202, "Wymiana okien w bloku"),
    ],
    rating: 4.6,
    reviewCount: 32,
    verified: true,
    createdAt: "2024-02-20",
  },
  {
    id: "3",
    name: "Hydraulik24",
    type: "zlota-raczka",
    categoryId: "hydraulika",
    subcategoryIds: ["hydraulika-awarie", "instalacje-wodkan", "bialy-montaz"],
    city: "Kraków",
    phone: "+48 500 111 222",
    email: "jan.k@hydraulik24.pl",
    description:
      "Awaryjne naprawy hydrauliczne, instalacje wod-kan, wymiana baterii i armatury. Dojazd w ciągu 2 godzin.",
    portfolio: [
      photo("p3-1", "bialy-montaz", 301, "Kompletna łazienka"),
      photo("p3-2", "instalacje-wodkan", 302, "Instalacja w nowym budownictwie"),
    ],
    rating: 4.9,
    reviewCount: 89,
    verified: false,
    createdAt: "2024-03-10",
  },
  {
    id: "4",
    name: "Elektro-Serwis Kowalski",
    type: "firma",
    categoryId: "elektryka",
    subcategoryIds: ["instalacje-elektryczne", "oswietlenie", "smart-home"],
    city: "Wrocław",
    phone: "+48 71 345 67 89",
    email: "serwis@elektro-kowalski.pl",
    description:
      "Instalacje elektryczne, wymiana rozdzielni, montaż gniazdek i oświetlenia LED. Certyfikat SEP.",
    portfolio: [
      photo("p4-1", "oswietlenie", 401, "Oświetlenie LED w salonie"),
      photo("p4-2", "instalacje-elektryczne", 402, "Nowa rozdzielnia"),
    ],
    rating: 4.7,
    reviewCount: 24,
    verified: true,
    createdAt: "2024-01-28",
  },
  {
    id: "5",
    name: "Marek — Złota Rączka",
    type: "zlota-raczka",
    categoryId: "zlota-raczka",
    subcategoryIds: ["montaz-mebli", "drobne-naprawy", "naprawy-mieszane"],
    city: "Gdańsk",
    phone: "+48 600 333 444",
    email: "marek.zlota@gmail.com",
    description:
      "Drobne naprawy domowe: montaż półek, malowanie, kładzenie płytek, drobne hydraulika i elektryka.",
    portfolio: [
      photo("p5-1", "montaz-mebli", 501, "Szafa w zabudowie"),
      photo("p5-2", "drobne-naprawy", 502, "Naprawa drzwi balkonowych"),
    ],
    rating: 4.5,
    reviewCount: 18,
    verified: false,
    createdAt: "2024-04-05",
  },
  {
    id: "6",
    name: "BathroomDesign",
    type: "firma",
    categoryId: "remonty-wykonczenia",
    subcategoryIds: ["remont-lazienki", "plytki", "bialy-montaz"],
    city: "Łódź",
    phone: "+48 42 456 78 90",
    email: "info@bathroomdesign.pl",
    description:
      "Specjalizacja w remontach łazienek. Projekt, wykonawstwo, koordynacja hydrauliki i glazurnictwa.",
    portfolio: [
      photo("p6-1", "remont-lazienki", 601, "Łazienka w stylu loft"),
      photo("p6-2", "plytki", 602, "Duży format 120×60"),
      photo("p6-3", "remont-lazienki", 603, "Strefa prysznica"),
    ],
    rating: 4.4,
    reviewCount: 15,
    verified: true,
    createdAt: "2024-02-14",
  },
  {
    id: "7",
    name: "OknaPlus",
    type: "firma",
    categoryId: "drzwi-okna",
    subcategoryIds: ["okna-pcv", "serwis-okien", "rolety"],
    city: "Katowice",
    phone: "+48 32 567 89 01",
    email: "sprzedaz@oknaplus.pl",
    description:
      "Sprzedaż i montaż okien energooszczędnych. Serwis i regulacja istniejących okien.",
    portfolio: [
      photo("p7-1", "okna-pcv", 701, "Dom jednorodzinny — 12 okien"),
      photo("p7-2", "rolety", 702, "Rolety zewnętrzne"),
    ],
    rating: 4.3,
    reviewCount: 41,
    verified: true,
    createdAt: "2024-03-22",
  },
  {
    id: "8",
    name: "Tomasz — Hydraulika",
    type: "zlota-raczka",
    categoryId: "hydraulika",
    subcategoryIds: ["kotly-pompy", "ogrzewanie-podlogowe"],
    city: "Lublin",
    phone: "+48 510 555 666",
    email: "tomasz.hydro@wp.pl",
    description:
      "Instalacje grzewcze, ogrzewanie podłogowe, pompy ciepła. Przeglądy i serwis.",
    portfolio: [
      photo("p8-1", "ogrzewanie-podlogowe", 801, "Ogrzewanie podłogowe 120 m²"),
      photo("p8-2", "kotly-pompy", 802, "Montaż pompy ciepła"),
    ],
    rating: 4.8,
    reviewCount: 27,
    verified: true,
    createdAt: "2024-05-01",
  },
  {
    id: "9",
    name: "ElektroFix",
    type: "zlota-raczka",
    categoryId: "elektryka",
    subcategoryIds: ["elektryka-awarie", "instalacje-elektryczne"],
    city: "Szczecin",
    phone: "+48 520 777 888",
    email: "elektrofix@o2.pl",
    description:
      "Szybkie naprawy elektryczne, wymiana bezpieczników, montaż gniazdek i włączników.",
    portfolio: [
      photo("p9-1", "instalacje-elektryczne", 901, "Nowe gniazda w kuchni"),
    ],
    rating: 4.2,
    reviewCount: 12,
    verified: false,
    createdAt: "2024-06-12",
  },
  {
    id: "10",
    name: "RenovaDom",
    type: "firma",
    categoryId: "remonty-wykonczenia",
    subcategoryIds: ["remont-mieszkania", "malowanie", "podlogi"],
    city: "Bydgoszcz",
    phone: "+48 52 678 90 12",
    email: "kontakt@renovadom.pl",
    description:
      "Generalny wykonawca remontów. Od projektu po wykończenie. Gwarancja 3 lata na wykonane prace.",
    portfolio: [
      photo("p10-1", "remont-mieszkania", 1001, "Kompleksowy remont 65 m²"),
      photo("p10-2", "malowanie", 1002, "Malowanie po gładziach"),
      photo("p10-3", "podlogi", 1003, "Panele w całym mieszkaniu"),
    ],
    rating: 4.6,
    reviewCount: 33,
    verified: true,
    createdAt: "2024-04-18",
  },
  {
    id: "11",
    name: "KlimaExpert",
    type: "firma",
    categoryId: "klimatyzacja-wentylacja",
    subcategoryIds: ["montaz-klimatyzacji", "serwis-klimatyzacji"],
    city: "Warszawa",
    phone: "+48 22 987 65 43",
    email: "info@klimaexpert.pl",
    description:
      "Montaż i serwis klimatyzacji split oraz multi-split. Doradztwo doboru urządzeń.",
    portfolio: [
      photo("p11-1", "montaz-klimatyzacji", 1101, "Klimatyzacja w biurze"),
      photo("p11-2", "montaz-klimatyzacji", 1102, "Split w sypialni"),
    ],
    rating: 4.7,
    reviewCount: 21,
    verified: true,
    createdAt: "2024-07-01",
  },
  {
    id: "12",
    name: "Dach-Bud",
    type: "firma",
    categoryId: "dach-elewacja",
    subcategoryIds: ["naprawa-dachu", "ocieplenie", "rynny"],
    city: "Kraków",
    phone: "+48 12 345 67 89",
    email: "kontakt@dachbud.pl",
    description:
      "Naprawy i wymiana pokryć dachowych, ocieplenie elewacji styropianem i wełną.",
    portfolio: [
      photo("p12-1", "naprawa-dachu", 1201, "Wymiana dachówki"),
      photo("p12-2", "ocieplenie", 1202, "Elewacja — ocieplenie 150 m²"),
    ],
    rating: 4.5,
    reviewCount: 19,
    verified: true,
    createdAt: "2024-07-15",
  },
];

export function getTypeLabel(type: Company["type"]): string {
  return CONTRACTOR_TYPES.find((t) => t.value === type)?.label ?? type;
}

export function getCompanyById(id: string): Company | undefined {
  return MOCK_COMPANIES.find((c) => c.id === id);
}
