"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Instagram, MapPin } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { getCafeById } from "@/lib/queries/cafes";
import { setVisited, updateVisitDetails } from "@/lib/queries/visits";
import { useAuth } from "@/hooks/useAuth";
import { useMemories } from "@/hooks/useMemories";
import { PassportStamp } from "@/components/cafe/PassportStamp";
import { VisitForm } from "@/components/cafe/VisitForm";
import { PhotoUpload } from "@/components/cafe/PhotoUpload";
import { MemoryGrid } from "@/components/cafe/MemoryGrid";
import { Card } from "@/components/ui/Card";
import type { CafeWithVisit } from "@/lib/types/database";

export default function CafeDetailPage({ params }: { params: { id: string } }) {
  const supabase = createClient();
  const { user } = useAuth();
  const [cafe, setCafe] = useState<CafeWithVisit | null>(null);
  const [loading, setLoading] = useState(true);
  const { memories, uploading, addMemory, removeMemory } = useMemories(params.id);

  const reload = useCallback(async () => {
    setLoading(true);
    try {
      setCafe(await getCafeById(supabase, params.id));
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.id]);

  useEffect(() => {
    reload();
  }, [reload]);

  if (loading) return <p className="text-sm text-ink/40">Cargando...</p>;
  if (!cafe) return <p className="text-sm text-ink/40">No encontramos esta cafetería.</p>;

  return (
    <div className="space-y-6">
      <Link href="/cafeterias" className="flex items-center gap-1.5 text-xs text-ink/60 hover:text-ink">
        <ArrowLeft size={14} /> Volver a la lista
      </Link>

      <div className="flex items-start gap-4">
        <PassportStamp visited={!!cafe.visit?.visited} number={cafe.stamp_number} size={80} />
        <div>
          <h1 className="font-display text-3xl font-bold text-ink">{cafe.name}</h1>
          <p className="mt-1 flex items-center gap-1 text-sm text-ink/60">
            <MapPin size={14} /> {cafe.address || cafe.neighborhood}
          </p>
          {cafe.instagram && (
            <a
              href={`https://instagram.com/${cafe.instagram.replace("@", "")}`}
              target="_blank"
              rel="noreferrer"
              className="mt-1 flex items-center gap-1 text-xs text-stamp hover:underline"
            >
              <Instagram size={13} /> {cafe.instagram}
            </a>
          )}
        </div>
      </div>

      {cafe.description && <p className="max-w-2xl text-sm leading-relaxed text-ink/70">{cafe.description}</p>}

      <Card className="p-5">
        <VisitForm
          visit={cafe.visit}
          onToggleVisited={async (visited) => {
            await setVisited(supabase, cafe.id, visited, user?.id);
            await reload();
          }}
          onSaveDetails={async (patch) => {
            await updateVisitDetails(supabase, cafe.id, patch);
            await reload();
          }}
        />
      </Card>

      <div>
        <h2 className="mb-3 font-display text-xl font-semibold text-ink">Nuestros recuerdos aquí</h2>
        <div className="space-y-4">
          <PhotoUpload uploading={uploading} onUpload={(file, caption) => addMemory(file, caption, user?.id ?? null)} />
          <MemoryGrid memories={memories} onDelete={removeMemory} />
        </div>
      </div>
    </div>
  );
}
