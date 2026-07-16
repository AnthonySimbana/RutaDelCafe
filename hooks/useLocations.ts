"use client";

import { useCallback, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { createLocation, deleteLocation, getLocations, updateLocation } from "@/lib/queries/locations";
import type { AppLocation } from "@/lib/types/database";

export function useLocations() {
  const supabase = createClient();
  const [locations, setLocations] = useState<AppLocation[]>([]);
  const [loading, setLoading] = useState(true);

  const reload = useCallback(async () => {
    setLoading(true);
    try {
      setLocations(await getLocations(supabase));
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  const addLocation = async (location: Partial<AppLocation>) => {
    await createLocation(supabase, location);
    await reload();
  };

  const editLocation = async (id: string, patch: Partial<AppLocation>) => {
    await updateLocation(supabase, id, patch);
    await reload();
  };

  const removeLocation = async (id: string) => {
    await deleteLocation(supabase, id);
    await reload();
  };

  return { locations, loading, addLocation, editLocation, removeLocation, reload };
}
