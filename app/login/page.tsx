import Image from "next/image";
import Link from "next/link";
import { Coffee } from "lucide-react";
import { AuthForm } from "@/components/auth/AuthForm";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-[#FCFBF8]">

      <div className="mx-auto grid min-h-screen max-w-7xl lg:grid-cols-2">


        <section className="flex flex-col justify-center px-8 py-16 lg:px-20">

          <Link
            href="/"
            className="mb-8 flex items-center gap-3"
          >
            <Coffee className="h-6 w-6 text-[#6F4E37]" />

            <span className="text-lg font-semibold">
              El Pasaporte del Café
            </span>
          </Link>

          <h1 className="text-5xl font-black leading-tight text-zinc-900">
            Bienvenido
            <br />
            nuevamente.
          </h1>

          <p className="mt-6 max-w-md text-lg leading-8 text-zinc-500">
            Inicia sesión para seguir explorando cafeterías,
            guardar recuerdos y completar tu pasaporte.
          </p>

          <div className="mt-12 max-w-md">

            <div className="rounded-[32px] border border-zinc-200 bg-white p-8 shadow-sm">

              <AuthForm />

            </div>

          </div>

        </section>

        {/* Lado derecho */}

        <section className="relative hidden lg:block">

          <Image
            src="https://media.istockphoto.com/id/1859646927/es/foto/imagen-de-primer-plano-de-un-hombre-y-una-mujer-tintineando-tazas-de-caf%C3%A9-blanco-en-la.jpg?s=612x612&w=0&k=20&c=Juw94UAigv_0Xjz6FlLluho0-rpHL14dSAGusD97wos="
            alt="Compartiendo un café"
            fill
            className="object-cover"
          />

          <div className="absolute inset-0 bg-black/10" />

          <div className="absolute bottom-12 left-12 max-w-sm rounded-3xl bg-white/80 p-6 backdrop-blur">

            <p className="text-xl font-semibold">
              "Cada cafetería tiene una historia."
            </p>

            <p className="mt-3 text-sm text-zinc-600">
              Guarda cada visita, cada fotografía y cada conversación.
            </p>

          </div>

        </section>

      </div>

    </main>
  );
}