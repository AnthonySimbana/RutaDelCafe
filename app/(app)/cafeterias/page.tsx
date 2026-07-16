"use client";

import { useMemo, useState } from "react";
import { useCafes } from "@/hooks/useCafes";
import { CafeCard } from "@/components/cafe/CafeCard";
import { MapFilters,  type FilterValue } from "@/components/map/MapFilters";

export default function CafeteriasPage() {
  const { cafes, loading, visitadas, total } = useCafes();

  const [filter, setFilter] = useState<FilterValue>("todas");

  const filtered = useMemo(() => {
    if (filter === "visitadas") {
      return cafes.filter((c) => c.visit?.visited);
    }

    if (filter === "pendientes") {
      return cafes.filter((c) => !c.visit?.visited);
    }

    return cafes;
  }, [cafes, filter]);

  const porcentaje =
    total > 0
      ? Math.round((visitadas / total) * 100)
      : 0;

  return (
    <main className="space-y-8">

      {/* Header */}
      <section className="space-y-4">

        <div className="flex items-end justify-between">

          <div>

            <h1
              className="
                font-display
                text-3xl
                font-semibold
                tracking-tight
                text-ink
              "
            >
              Cafeterías
            </h1>

            <p className="mt-1 text-sm text-ink/50">
              {visitadas} de {total} visitadas
            </p>

          </div>

          <span
            className="
              text-sm
              font-semibold
              text-[#A33B2E]
            "
          >
            {porcentaje}%
          </span>

        </div>

        {/* Barra de progreso */}
        <div
          className="
            h-2
            overflow-hidden
            rounded-full
            bg-[#EFE6D3]
          "
        >

          <div
            className="
              h-full
              rounded-full
              bg-[#A33B2E]
              transition-all
              duration-700
            "
            style={{
              width: `${porcentaje}%`,
            }}
          />

        </div>

      </section>

      {/* Chips */}
      <MapFilters
        value={filter}
        onChange={setFilter}
        showWork={false}
        onToggleWork={() => {}}
      />

      {/* Cantidad visible */}
      {!loading && (
        <p className="text-sm text-ink/40">
          {filtered.length} {filtered.length === 1 ? "cafetería" : "cafeterías"}
        </p>
      )}

      {/* Contenido */}
      {loading ? (

        <div className="py-12 text-center text-sm text-ink/40">
          Cargando cafeterías...
        </div>

      ) : filtered.length === 0 ? (

        <div
          className="
            rounded-3xl
            border
            border-dashed
            border-[#E5DDD2]
            bg-[#FCFAF7]
            py-16
            text-center
          "
        >
          <p className="text-sm text-ink/50">
            No hay cafeterías para este filtro.
          </p>
        </div>

      ) : (

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((cafe) => (
            <CafeCard
              key={cafe.id}
              cafe={cafe}
            />
          ))}
        </div>

      )}

    </main>
  );
}