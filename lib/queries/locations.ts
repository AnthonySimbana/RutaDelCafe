import { SupabaseClient } from "@supabase/supabase-js";
import type { AppLocation } from "@/lib/types/database";

type Client = SupabaseClient;

export async function getLocations(supabase: Client): Promise<AppLocation[]> {
  const { data, error } = await supabase.from("locations").select("*");
  if (error) throw error;
  return data ?? [];
}

export async function createLocation(supabase: Client, location: Partial<AppLocation>) {
  const { data, error } = await supabase.from("locations").insert(location).select().single();
  if (error) throw error;
  return data;
}

export async function updateLocation(supabase: Client, id: string, patch: Partial<AppLocation>) {
  const { data, error } = await supabase.from("locations").update(patch).eq("id", id).select().single();
  if (error) throw error;
  return data;
}

export async function deleteLocation(supabase: Client, id: string) {
  const { error } = await supabase.from("locations").delete().eq("id", id);
  if (error) throw error;
}
