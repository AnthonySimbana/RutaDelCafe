"use client";

import { useCallback, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { getCafesWithVisits } from "@/lib/queries/cafes";
import { setVisited, updateVisitDetails } from "@/lib/queries/visits";
import type { CafeWithVisit } from "@/lib/types/database";

export function useCafes() {
  const supabase = createClient();
  const [cafes, setCafes] = useState<CafeWithVisit[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    try {
      setCafes(await getCafesWithVisits(supabase));
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al cargar las cafeterías");
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  const toggleVisited = async (cafeId: string, visited: boolean, userId?: string) => {
    await setVisited(supabase, cafeId, visited, userId);
    await reload();
  };

  const saveVisitDetails = async (
    cafeId: string,
    patch: { rating?: number | null; notes?: string | null }
  ) => {
    await updateVisitDetails(supabase, cafeId, patch);
    await reload();
  };

  const visitadas = cafes.filter((c) => c.visit?.visited).length;

  return {
    cafes,
    loading,
    error,
    reload,
    toggleVisited,
    saveVisitDetails,
    visitadas,
    total: cafes.length,
  };
}
