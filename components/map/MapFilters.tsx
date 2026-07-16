"use client";

import { cn } from "@/lib/utils";

export type FilterValue =
  | "todas"
  | "visitadas"
  | "pendientes";


interface MapFiltersProps {
  value: FilterValue;
  onChange: (value: FilterValue) => void;
  showWork: boolean;
  onToggleWork: (value: boolean) => void;
}


const filters: {
  id: FilterValue;
  label: string;
  icon: string;
}[] = [
  {
    id: "todas",
    label: "Todas",
    icon: "☕",
  },
  {
    id: "visitadas",
    label: "Visitadas",
    icon: "❤️",
  },
  {
    id: "pendientes",
    label: "Pendientes",
    icon: "⏳",
  },
];


export function MapFilters({
  value,
  onChange,
  showWork,
  onToggleWork,
}: MapFiltersProps) {


  const buttonBase = `
    flex
    flex-col
    sm:flex-row

    items-center
    justify-center

    gap-1
    sm:gap-2

    rounded-full

    px-3
    py-2

    text-sm
    font-medium

    transition-all
    duration-200

    active:scale-95

    sm:px-4
  `;


  return (

    <div
      className="
        flex
        w-full
        items-center
        gap-2
      "
    >


      {/* Filtros principales */}

      <div
        className="
          flex
          flex-1

          gap-2

          overflow-x-auto
          scrollbar-none
        "
      >

        {filters.map((filter) => (

          <button
            key={filter.id}
            onClick={() => onChange(filter.id)}

            className={cn(
              buttonBase,

              value === filter.id

                ? `
                  bg-[#241812]
                  text-white
                  shadow-sm
                `

                :

                `
                  bg-white
                  text-ink/60
                  hover:bg-[#EFE6D3]
                `
            )}
          >

            <span
              className="
                text-base
                leading-none
              "
            >
              {filter.icon}
            </span>


            <span
                className="
                text-[11px]
                leading-none
                sm:text-sm
              "
            >
              {filter.label}
            </span>


          </button>

        ))}

      </div>



      {/* Trabajo */}

      <button
        onClick={() => onToggleWork(!showWork)}

        className={cn(
          buttonBase,

          showWork

            ?

            `
            bg-[#2F5233]
            text-white
            shadow-sm
            `

            :

            `
            bg-white
            text-ink/60
            hover:bg-[#EFE6D3]
            `
        )}
      >

        <span
          className="
            text-base
            leading-none
          "
        >
          📍
        </span>


        <span
        className="
          text-[11px]
          leading-none

          sm:text-sm
        "
      >
        Trabajo
      </span>


      </button>


    </div>

  );
}