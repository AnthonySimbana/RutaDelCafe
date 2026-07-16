import { SupabaseClient } from "@supabase/supabase-js";
import type { Memory } from "@/lib/types/database";

type Client = SupabaseClient;

const BUCKET = "memories";

export async function getMemoriesByCafeId(supabase: Client, cafeId: string): Promise<Memory[]> {
  const { data, error } = await supabase
    .from("memories")
    .select("*")
    .eq("cafe_id", cafeId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function getAllMemories(supabase: Client): Promise<Memory[]> {
  const { data, error } = await supabase
    .from("memories")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

/** Sube una foto al bucket "memories" y devuelve su URL pública. */
export async function uploadMemoryPhoto(supabase: Client, cafeId: string, file: File) {
  const ext = file.name.split(".").pop();
  const path = `${cafeId}/${crypto.randomUUID()}.${ext}`;

  const { error: uploadError } = await supabase.storage.from(BUCKET).upload(path, file, {
    cacheControl: "3600",
    upsert: false,
  });
  if (uploadError) throw uploadError;

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
  return data.publicUrl;
}

export async function createMemory(
  supabase: Client,
  memory: { cafe_id: string; photo_url: string; caption?: string | null; user_id?: string | null }
) {
  const { data, error } = await supabase.from("memories").insert(memory).select().single();
  if (error) throw error;
  return data;
}

/** Flujo completo: sube el archivo y crea el registro en un solo paso. */
export async function addMemoryWithPhoto(
  supabase: Client,
  cafeId: string,
  file: File,
  caption: string | null,
  userId: string | null
) {
  const photoUrl = await uploadMemoryPhoto(supabase, cafeId, file);
  return createMemory(supabase, { cafe_id: cafeId, photo_url: photoUrl, caption, user_id: userId });
}

export async function deleteMemory(supabase: Client, id: string, photoPath?: string) {
  const { error } = await supabase.from("memories").delete().eq("id", id);
  if (error) throw error;
  if (photoPath) {
    await supabase.storage.from(BUCKET).remove([photoPath]);
  }
}
