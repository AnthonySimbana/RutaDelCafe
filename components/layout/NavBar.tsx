"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Map,
  Coffee,
  Images,
  User,
} from "lucide-react";

import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";


const LINKS = [
  {
    href: "/mapa",
    label: "Mapa",
    icon: Map,
  },
  {
    href: "/cafeterias",
    label: "Cafeterías",
    icon: Coffee,
  },
  {
    href: "/recuerdos",
    label: "Recuerdos",
    icon: Images,
  },
  {
    href: "/perfil",
    label: "Perfil",
    icon: User,
  },
];


export function Navbar() {

  const pathname = usePathname();
  const {  } = useAuth();


  return (

    <header
      className="
        sticky
        top-0
        z-40

        border-b
        border-black/5

        bg-white/60
        backdrop-blur-xl
      "
    >

      <div
        className="
          mx-auto

          flex
          max-w-6xl

          items-center
          justify-between

          px-4
          py-4
          sm:px-6
        "
      >


        {/* Logo */}

        <Link
          href="/mapa"
          className="
            flex
            items-center
            gap-2

            transition-opacity
            hover:opacity-80
          "
        >

          <div
            className="
              flex
              h-9
              w-9

              items-center
              justify-center

              rounded-full

              bg-ink
              text-paper
            "
          >
            <Coffee size={17}/>
          </div>


          <span
            className="
              hidden
              font-display
              text-lg
              font-semibold

              text-ink

              sm:block
            "
          >
            Pasaporte del Café
          </span>


        </Link>



        {/* Navegación */}

        <nav
          className="
            flex
            items-center
            gap-1
          "
        >

          {LINKS.map(
            ({
              href,
              label,
              icon: Icon,
            }) => {

              const active =
                pathname?.startsWith(href);


              return (

                <Link
                  key={href}
                  href={href}

                  title={label}

                  className={cn(
                    `
                    flex
                    items-center
                    gap-2

                    rounded-full

                    px-3
                    py-2

                    text-sm
                    font-medium

                    transition-all
                    duration-300
                    `,
                    
                    active
                      ?
                      `
                      bg-ink
                      text-paper
                      shadow-sm
                      `
                      :
                      `
                      text-ink/60
                      hover:bg-ink/5
                      hover:text-ink
                      `
                  )}
                >

                  <Icon size={17}/>


                  {/* Oculto en móvil */}

                  <span
                    className="
                      hidden
                      md:inline
                    "
                  >
                    {label}
                  </span>


                </Link>

              );
            }
          )}


        </nav>


      </div>

    </header>

  );
}