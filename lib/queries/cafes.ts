import { SupabaseClient } from "@supabase/supabase-js";
import type { Cafe, CafeWithVisit } from "@/lib/types/database";

type Client = SupabaseClient;

/** Trae las 19 cafeterías junto con su estado de visita y sus recuerdos. */
export async function getCafesWithVisits(supabase: Client): Promise<CafeWithVisit[]> {
  const [{ data: cafes, error: cafesError }, { data: visits, error: visitsError }, { data: memories, error: memoriesError }] =
    await Promise.all([
      supabase.from("cafes").select("*").order("stamp_number", { ascending: true }),
      supabase.from("visits").select("*"),
      supabase.from("memories").select("*").order("created_at", { ascending: false }),
    ]);

  if (cafesError) throw cafesError;
  if (visitsError) throw visitsError;
  if (memoriesError) throw memoriesError;

  return (cafes ?? []).map((cafe) => ({
    ...cafe,
    visit: visits?.find((v) => v.cafe_id === cafe.id) ?? null,
    memories: memories?.filter((m) => m.cafe_id === cafe.id) ?? [],
  }));
}

export async function getCafeById(supabase: Client, id: string): Promise<CafeWithVisit | null> {
  const { data: cafe, error } = await supabase.from("cafes").select("*").eq("id", id).single();
  if (error) throw error;
  if (!cafe) return null;

  const [{ data: visit }, { data: memories }] = await Promise.all([
    supabase.from("visits").select("*").eq("cafe_id", id).maybeSingle(),
    supabase.from("memories").select("*").eq("cafe_id", id).order("created_at", { ascending: false }),
  ]);

  return { ...cafe, visit: visit ?? null, memories: memories ?? [] };
}

export async function createCafe(supabase: Client, cafe: Partial<Cafe>) {
  const { data, error } = await supabase.from("cafes").insert(cafe).select().single();
  if (error) throw error;
  return data;
}

export async function updateCafe(supabase: Client, id: string, patch: Partial<Cafe>) {
  const { data, error } = await supabase.from("cafes").update(patch).eq("id", id).select().single();
  if (error) throw error;
  return data;
}

export async function deleteCafe(supabase: Client, id: string) {
  const { error } = await supabase.from("cafes").delete().eq("id", id);
  if (error) throw error;
}

export async function getPassportProgress(supabase: Client) {
  const { data, error } = await supabase.from("passport_progress").select("*").single();
  if (error) throw error;
  return data;
}
