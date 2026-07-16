"use client";

import { Coffee } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  value: number;
  onChange?: (value: number) => void;
  size?: number;
  readOnly?: boolean;
}

export function StarRating({
  value,
  onChange,
  size = 22,
  readOnly = false,
}: StarRatingProps) {
  return (
    <div
      className="flex items-center gap-2"
      role="radiogroup"
      aria-label="Calificación"
    >
      {[1, 2, 3, 4, 5].map((n) => {
        const active = n <= value;

        return (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={value === n}
            disabled={readOnly}
            onClick={() => onChange?.(n)}
            className={cn(
              "transition-all duration-200",

              !readOnly &&
                "cursor-pointer hover:-translate-y-0.5 hover:scale-125 active:scale-110",

              readOnly &&
                "cursor-default"
            )}
          >
            <Coffee
              size={size}
              strokeWidth={1.8}
              className={cn(
                active
                  ? "fill-[#A33B2E] text-[#A33B2E]"
                  : "text-[#D8D0C6]"
              )}
            />
          </button>
        );
      })}
    </div>
  );
}