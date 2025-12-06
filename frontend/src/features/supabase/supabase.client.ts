import type { Database } from "@generated/db/types";
import { createClient } from "@supabase/supabase-js";

export const supabase = createClient<Database>(
  // biome-ignore lint/style/noNonNullAssertion: provided by config
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  // biome-ignore lint/style/noNonNullAssertion: provided by config
  process.env.NEXT_PUBLIC_PUBLISHABLE_KEY!,
);
