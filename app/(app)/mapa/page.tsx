"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { useCafes } from "@/hooks/useCafes";
import { useLocations } from "@/hooks/useLocations";
import { MapFilters, type FilterValue } from "@/components/map/MapFilters";

const CoffeeMap = dynamic(
  () =>
    import("@/components/map/CoffeeMap").then(
      (m) => m.CoffeeMap
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full items-center justify-center text-sm text-ink/40">
        Cargando mapa...
      </div>
    ),
  }
);

export default function MapaPage() {
  const { cafes, loading, visitadas, total } = useCafes();
  const { locations } = useLocations();

  const [filter, setFilter] = useState<FilterValue>("todas");
  const [showWork, setShowWork] = useState(true);

  const filteredCafes = useMemo(() => {
    switch (filter) {
      case "visitadas":
        return cafes.filter((c) => c.visit?.visited);

      case "pendientes":
        return cafes.filter((c) => !c.visit?.visited);

      default:
        return cafes;
    }
  }, [cafes, filter]);


  const porcentaje =
    total > 0
      ? Math.round((visitadas / total) * 100)
      : 0;


  return (
    <main className="space-y-5">

      {/* Header estilo perfil Instagram */}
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
        Cafés
      </h1>

      <p className="mt-1 text-sm text-ink/50">
        {visitadas} de {total} visitadas
      </p>

    </div>

    <span
      className="
        text-sm
        font-medium
        text-[#A33B2E]
      "
    >
      {porcentaje}%
    </span>

  </div>



  {/* Barra progreso */}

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


      {/* Filtros */}
      <div className="
        rounded-full
        bg-white/60
        p-1
        shadow-sm
        backdrop-blur
      ">
        <MapFilters
          value={filter}
          onChange={setFilter}
          showWork={showWork}
          onToggleWork={setShowWork}
        />
      </div>



      {/* MAPA */}
      <section
        className="
          relative
          h-[68vh]
          overflow-hidden
          rounded-[28px]
          bg-white
          shadow-sm
        "
      >

        {loading ? (

          <div className="
            flex
            h-full
            items-center
            justify-center
            text-sm
            text-ink/40
          ">
            Cargando cafeterías...
          </div>

        ) : (

          <CoffeeMap
            cafes={filteredCafes}
            locations={showWork ? locations : []}
          />

        )}

      </section>


    </main>
  );
}

