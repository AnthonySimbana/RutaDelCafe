"use client";

import { X } from "lucide-react";
import type { Memory } from "@/lib/types/database";

interface MemoryGridProps {
  memories: Memory[];
  onDelete?: (id: string) => void;
  showCafeLabel?: boolean;
}

export function MemoryGrid({ memories, onDelete }: MemoryGridProps) {
  if (memories.length === 0) {
    return (
      <div className="rounded-2xl border border-ink/10 bg-paper p-8 text-center">
        <p className="text-sm text-ink/50">
          Todavía no hay recuerdos guardados.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-5 sm:grid-cols-3">
      {memories.map((m) => (
<figure
  key={m.id}
  className="
    group
    relative
    overflow-hidden
    rounded-2xl
    border
    border-ink/10
    bg-paper
    transition-all
    duration-300
    hover:-translate-y-1
    hover:border-[#D9C7A5]
  "
>
  {/* Imagen */}
  <div className="relative aspect-square overflow-hidden">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img
      src={m.photo_url}
      alt={m.caption ?? "Recuerdo"}
      className="
        h-full
        w-full
        object-cover
        transition-transform
        duration-500
        group-hover:scale-105
      "
    />

    {/* Botón eliminar */}
    {onDelete && (
      <button
        onClick={() => onDelete(m.id)}
        aria-label="Eliminar recuerdo"
        className="
          absolute
          right-3
          top-3

          rounded-full
          bg-paper/90
          p-2

          text-ink/70
          backdrop-blur-md

          opacity-0
          transition-all
          duration-300

          group-hover:opacity-100

          hover:bg-white
          hover:text-red-500
        "
      >
        <X size={14} />
      </button>
    )}

    {/* Caja de texto estilo historias */}
    {m.caption && (
      <div
        className="
          absolute
          bottom-1
          left-1
          right-1
          
        "
      >
        <div
          className="
            max-w-[100%]

            rounded-2xl

            bg-black/5
            backdrop-blur-md

            border
            border-white/15

            px-2
            py-1

            shadow-lg
          "
        >
          <p
            className="
              line-clamp-2

              text-[9px]
              leading-1
              text-white
            "
          >
            {m.caption}
          </p>
        </div>
      </div>
    )}
  </div>
</figure>
      ))}
    </div>
  );
}