"use client";

import { useState } from "react";
import { Heart, Coffee } from "lucide-react";

import { StarRating } from "@/components/cafe/StarRating";
import { Button } from "@/components/ui/Button";

import type { Visit } from "@/lib/types/database";

interface VisitFormProps {
  visit: Visit | null;
  onToggleVisited: (visited: boolean) => Promise<void>;
  onSaveDetails: (patch: {
    rating?: number | null;
    notes?: string | null;
  }) => Promise<void>;
}

export function VisitForm({
  visit,
  onToggleVisited,
  onSaveDetails,
}: VisitFormProps) {
  const visited = !!visit?.visited;

  const [rating, setRating] = useState(
    visit?.rating ?? 0
  );

  const [notes, setNotes] = useState(
    visit?.notes ?? ""
  );

  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);

    try {
      await onSaveDetails({
        rating: rating || null,
        notes: notes || null,
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">

      {/* Estado */}

      <div className="flex items-center justify-between">

        {visited ? (

          <span
            className="
              inline-flex
              items-center
              gap-2
              rounded-full
              bg-[#FBECEC]
              px-3
              py-1.5
              text-xs
              font-medium
              text-[#A33B2E]
            "
          >
            <Heart
              size={14}
              className="fill-[#A33B2E]"
            />

            Visitada

          </span>

        ) : (

          <span
            className="
              inline-flex
              items-center
              gap-2
              rounded-full
              bg-[#F8F3EA]
              px-3
              py-1.5
              text-xs
              font-medium
              text-[#8B5E3C]
            "
          >
            <Coffee size={14} />

            Pendiente

          </span>

        )}

        <Button
          variant={visited ? "secondary" : "primary"}
          size="sm"
          onClick={() => onToggleVisited(!visited)}
        >
          {visited
            ? "Quitar sello"
            : "Sellar pasaporte"}
        </Button>

      </div>

      {visited && (

        <div className="space-y-6 border-t border-[#EFE6D3] pt-6">

          {/* Calificación */}

          <div>

            <label
              className="
                mb-3
                block
                text-sm
                font-medium
                text-ink
              "
            >
              ¿Cómo estuvo la experiencia?
            </label>

            <StarRating
              value={rating}
              onChange={setRating}
              size={28}
            />

          </div>

          {/* Reseña */}

          <div>

            <label
              className="
                mb-3
                block
                text-sm
                font-medium
                text-ink
              "
            >
              Cuéntanos un recuerdo
            </label>

            <textarea
              rows={5}
              value={notes}
              onChange={(e) =>
                setNotes(e.target.value)
              }
              placeholder="¿Qué pidieron? ¿Qué fue lo que más les gustó? ¿Volverían?"
              className="
                w-full
                resize-none
                rounded-2xl
                border
                border-[#E8DFD4]
                bg-[#FCFAF7]
                px-4
                py-3
                text-sm
                leading-relaxed
                text-ink

                placeholder:text-ink/35

                transition

                focus:border-[#A33B2E]
                focus:outline-none
              "
            />

          </div>

          {/* Botón */}

          <div className="flex justify-end">

            <Button
              onClick={handleSave}
              disabled={saving}
            >
              {saving
                ? "Sellando..."
                : "Guardar experiencia"}
            </Button>

          </div>

        </div>

      )}

    </div>
  );
}