import { SupabaseClient } from "@supabase/supabase-js";
import type { Visit } from "@/lib/types/database";

type Client = SupabaseClient;

export async function getVisitByCafeId(supabase: Client, cafeId: string): Promise<Visit | null> {
  const { data, error } = await supabase.from("visits").select("*").eq("cafe_id", cafeId).maybeSingle();
  if (error) throw error;
  return data;
}

/** Marca (o desmarca) una cafetería como visitada. */
export async function setVisited(
  supabase: Client,
  cafeId: string,
  visited: boolean,
  visitedBy?: string
) {
  const { data, error } = await supabase
    .from("visits")
    .update({
      visited,
      visited_at: visited ? new Date().toISOString().slice(0, 10) : null,
      visited_by: visitedBy ?? null,
      updated_at: new Date().toISOString(),
    })
    .eq("cafe_id", cafeId)
    .select()
    .single();
  if (error) throw error;
  return data;
}

/** Guarda la calificación y descripción/reseña de una visita. */
export async function updateVisitDetails(
  supabase: Client,
  cafeId: string,
  patch: { rating?: number | null; notes?: string | null }
) {
  const { data, error } = await supabase
    .from("visits")
    .update({ ...patch, updated_at: new Date().toISOString() })
    .eq("cafe_id", cafeId)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function getAllVisits(supabase: Client): Promise<Visit[]> {
  const { data, error } = await supabase.from("visits").select("*");
  if (error) throw error;
  return data ?? [];
}
