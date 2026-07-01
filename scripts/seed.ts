import { createClient } from "@supabase/supabase-js";
import { MOCK_COMPANIES } from "../src/lib/data";
import { companyToRow } from "../src/lib/normalize-company";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key =
  process.env.SUPABASE_SECRET_KEY ||
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!url || !key) {
  console.error("Uzupełnij NEXT_PUBLIC_SUPABASE_URL i klucze w .env.local");
  process.exit(1);
}

const supabase = createClient(url, key);
const rows = MOCK_COMPANIES.map(companyToRow);

const { error } = await supabase.from("companies").upsert(rows, {
  onConflict: "id",
});

if (error) {
  console.error("Seed failed:", error.message);
  process.exit(1);
}

console.log(`Zaimportowano ${rows.length} firm do Supabase.`);
