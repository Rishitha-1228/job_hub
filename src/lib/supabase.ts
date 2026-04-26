import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://pqclwkfiatpjittocdci.supabase.co";
const supabaseKey = "sb_publishable_GCU5qq3OfUf0xhxJSRzhcg_C2QUD49L";

export const supabase = createClient(supabaseUrl, supabaseKey);