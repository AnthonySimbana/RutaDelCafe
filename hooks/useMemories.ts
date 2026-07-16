"use client";

import { useCallback, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { addMemoryWithPhoto, deleteMemory, getAllMemories, getMemoriesByCafeId } from "@/lib/queries/memories";
import type { Memory } from "@/lib/types/database";

export function useMemories(cafeId?: string) {
  const supabase = createClient();
  const [memories, setMemories] = useState<Memory[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  const reload = useCallback(async () => {
    setLoading(true);
    try {
      setMemories(cafeId ? await getMemoriesByCafeId(supabase, cafeId) : await getAllMemories(supabase));
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cafeId]);

  useEffect(() => {
    reload();
  }, [reload]);

  const addMemory = async (file: File, caption: string, userId: string | null) => {
    if (!cafeId) return;
    setUploading(true);
    try {
      await addMemoryWithPhoto(supabase, cafeId, file, caption || null, userId);
      await reload();
    } finally {
      setUploading(false);
    }
  };

  const removeMemory = async (id: string) => {
    await deleteMemory(supabase, id);
    await reload();
  };

  return { memories, loading, uploading, addMemory, removeMemory, reload };
}
