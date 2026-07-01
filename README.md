# FERTIX

Katalog fachowców — Next.js + Supabase.

## Stack

- Next.js 16 (App Router)
- Tailwind CSS 4
- Supabase (PostgreSQL)
- Google Places API (opcjonalnie — synchronizacja opinii)

## Konfiguracja Supabase

1. Utwórz projekt: [https://bnyeuntqtuiendnyxcks.supabase.co](https://bnyeuntqtuiendnyxcks.supabase.co)
2. W **SQL Editor** uruchom plik `supabase/schema.sql`
3. Skopiuj `.env.local.example` → `.env.local` i wklej klucze z **Connect → Next.js** (lub **Settings → API**):
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (nowy format, `sb_publishable_...`)
   - albo `NEXT_PUBLIC_SUPABASE_ANON_KEY` (stary format — oba działają)
   - opcjonalnie `SUPABASE_SECRET_KEY` / `SUPABASE_SERVICE_ROLE_KEY` do zapisu po serwerze
4. (Opcjonalnie) Zaimportuj dane testowe: `npm run db:seed`

## Google Maps — opinie

1. W formularzu dodawania firmy wklej **link Google Maps**
2. Ustaw `GOOGLE_PLACES_API_KEY` w `.env.local` (Google Cloud Console → Places API New)
3. Przy zapisie profilu opinie synchronizują się automatycznie
4. Na profilu firmy: przycisk **Odśwież opinie Google**

Bez klucza API link do mapy działa, ale opinie nie pobiorą się automatycznie.

## Uruchomienie

```bash
npm install
npm run dev
```

Aplikacja: [http://localhost:3000](http://localhost:3000)

## Skrypty

| Komenda | Opis |
|---------|------|
| `npm run dev` | Serwer deweloperski |
| `npm run build` | Build produkcyjny |
| `npm run db:seed` | Import mockowych firm do Supabase |
