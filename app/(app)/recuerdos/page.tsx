"use client";

import Link from "next/link";
import { useCafes } from "@/hooks/useCafes";
import { MemoryGrid } from "@/components/cafe/MemoryGrid";

export default function RecuerdosPage() {
  const { cafes, loading } = useCafes();
  const cafesConRecuerdos = cafes.filter((c) => c.memories.length > 0);
  const totalFotos = cafes.reduce((acc, c) => acc + c.memories.length, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-semibold text-ink">Nuestros recuerdos</h1>
        <p className="text-sm text-ink/60">{totalFotos} fotos guardadas en el recorrido</p>
      </div>

      {loading ? (
        <p className="text-sm text-ink/40">Cargando...</p>
      ) : cafesConRecuerdos.length === 0 ? (
        <p className="text-sm italic text-ink/40">
          Todavía no hay fotos. Ve al detalle de una cafetería visitada y sube la primera.
        </p>
      ) : (
        <div className="space-y-8">
          {cafesConRecuerdos.map((cafe) => (
            <section key={cafe.id}>
              <Link
                href={`/cafeterias/${cafe.id}`}
                className="mb-3 inline-block font-display text-lg font-semibold text-ink hover:text-stamp"
              >
                {cafe.name}
              </Link>
              <MemoryGrid memories={cafe.memories} />
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
