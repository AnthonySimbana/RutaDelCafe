import Link from "next/link";
import { MapPin, Heart } from "lucide-react";

import { Card } from "@/components/ui/Card";
import { PassportStamp } from "@/components/cafe/PassportStamp";
import { StarRating } from "@/components/cafe/StarRating";

import type { CafeWithVisit } from "@/lib/types/database";

export function CafeCard({
  cafe,
}: {
  cafe: CafeWithVisit;
}) {
  const visited = !!cafe.visit?.visited;

  return (
    <Link href={`/cafeterias/${cafe.id}`}>

      <Card
        className="
          group
          overflow-hidden
          rounded-3xl
          border-[#EFE6D3]
          bg-white
          p-5
          transition-all
          duration-300
          hover:-translate-y-1
          hover:shadow-xl
        "
      >

        <div className="flex items-start gap-4">

          {/* Sello */}

          <PassportStamp
            visited={visited}
            number={cafe.stamp_number}
            size={52}
          />



          <div className="min-w-0 flex-1">

            {/* Nombre */}

            <h3
              className="
                truncate
                font-display
                text-lg
                font-semibold
                text-ink
              "
            >
              {cafe.name}
            </h3>



            {/* Barrio */}

            <div
              className="
                mt-1
                flex
                items-center
                gap-1
                text-sm
                text-ink/50
              "
            >
              <MapPin size={14} />

              {cafe.neighborhood}
            </div>



            {/* Estado */}

            <div className="mt-4">

              {visited ? (

                <div className="space-y-2">

                  <div className="flex items-center gap-2">

                    <Heart
                      size={14}
                      className="fill-[#A33B2E] text-[#A33B2E]"
                    />

                    <span className="text-xs font-medium text-[#A33B2E]">
                      Visitada
                    </span>

                  </div>

                  <StarRating
                    value={cafe.visit?.rating ?? 0}
                    readOnly
                    size={14}
                  />

                </div>

              ) : (

                <span
                  className="
                    inline-flex
                    items-center
                    rounded-full
                    bg-[#F8F3EA]
                    px-3
                    py-1
                    text-xs
                    font-medium
                    text-[#8B5E3C]
                  "
                >
                  ☕ Pendiente
                </span>

              )}

            </div>

          </div>

        </div>

      </Card>

    </Link>
  );
}