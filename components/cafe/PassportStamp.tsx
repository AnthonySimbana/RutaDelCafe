import { cn } from "@/lib/utils";

interface PassportStampProps {
  visited: boolean;
  number: number;
  size?: number;
  className?: string;
}

/**
 * El elemento de firma del diseño: un sello de pasaporte real, con anillo
 * dentado y texto en arco. Tinta llena si ya se visitó, solo contorno
 * (esperando su sello) si está pendiente.
 */
export function PassportStamp({ visited, number, size = 72, className }: PassportStampProps) {
  const id = `stamp-arc-${number}`;
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={cn("shrink-0 -rotate-6", className)}
      aria-label={visited ? "Sello: cafetería visitada" : "Sello pendiente"}
    >
      <defs>
        <path id={id} d="M 15,50 A 35,35 0 1 1 85,50" fill="none" />
      </defs>
      <circle
        cx="50"
        cy="50"
        r="44"
        fill="none"
        stroke={visited ? "currentColor" : "currentColor"}
        strokeWidth={visited ? 3 : 2}
        strokeDasharray={visited ? undefined : "4 3"}
        className={visited ? "text-stamp" : "text-ink/25"}
      />
      <circle
        cx="50"
        cy="50"
        r="36"
        fill="none"
        strokeWidth="1.5"
        className={visited ? "text-stamp" : "text-ink/15"}
      />
      <text className={cn("font-mono", visited ? "fill-stamp" : "fill-ink/30")} fontSize="9" letterSpacing="2">
        <textPath href={`#${id}`} startOffset="50%" textAnchor="middle">
          {visited ? "VISITADO" : "PENDIENTE"}
        </textPath>
      </text>
      <text
        x="50"
        y="60"
        textAnchor="middle"
        className={cn("font-display font-bold", visited ? "fill-stamp" : "fill-ink/30")}
        fontSize="26"
      >
        {String(number).padStart(2, "0")}
      </text>
    </svg>
  );
}
