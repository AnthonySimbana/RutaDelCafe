"use client";

import { useState } from "react";
import { Trash2, MapPin } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useLocations } from "@/hooks/useLocations";
import { createClient } from "@/lib/supabase/client";
import { updateProfile } from "@/lib/queries/profiles";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { useRouter } from "next/navigation";
import { useRef } from "react";


export default function PerfilPage() {
  const supabase = createClient();
  const { user, profile, signOut } = useAuth();
  const { locations, addLocation, removeLocation } = useLocations();
  const router = useRouter();

  const [fullName, setFullName] = useState(profile?.full_name ?? "");
  const [color, setColor] = useState(profile?.color ?? "#A33B2E");
  const [savingProfile, setSavingProfile] = useState(false);

  const [label, setLabel] = useState("");
  const [lat, setLat] = useState("");
  const [lng, setLng] = useState("");
  const [locColor, setLocColor] = useState("#2F5233");
  const colorRef = useRef<HTMLInputElement>(null);

  const handleAddLocation = async () => {
    if (!label || !lat || !lng) return;
    await addLocation({
      user_id: user?.id ?? null,
      label,
      kind: "trabajo",
      latitude: parseFloat(lat),
      longitude: parseFloat(lng),
      icon_color: locColor,
    });
    setLabel("");
    setLat("");
    setLng("");
  };

  const handleSignOut = async () => {
    await signOut();
    router.push("/"); // o la ruta de inicio/login
  };

  const initial =
    fullName?.trim()?.charAt(0)?.toUpperCase() ??
    user?.email?.charAt(0)?.toUpperCase() ??
    "U";

  return (
    <div className="max-w-lg space-y-8">
      <section className="flex items-center gap-5">

        <div
          className="
            flex
            h-20
            w-20
            items-center
            justify-center

            rounded-full

            text-3xl
            font-semibold
            text-white

            shadow-sm
          "
          style={{ backgroundColor: color }}
        >
          {initial}
        </div>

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
            {fullName || "Tu perfil"}
          </h1>

          <p className="mt-1 text-sm text-ink/55">
            {user?.email}
          </p>

        </div>

      </section>

      <Card className="space-y-6 rounded-[32px] border border-zinc-200 bg-white p-8 shadow-sm">

        <div>

          <h2 className="text-xl font-semibold text-zinc-900">
            Ubicaciones de trabajo
          </h2>

          <p className="mt-2 text-sm leading-6 text-zinc-500">
            Agrega lugares importantes para visualizarlos en el mapa.
          </p>

        </div>

        <div className="space-y-3">

          {locations.map((loc) => (

            <div
              key={loc.id}
              className="
          flex
          items-center
          justify-between

          rounded-2xl

          border
          border-zinc-200

          bg-zinc-50

          px-4
          py-3
        "
            >

              <div className="flex items-center gap-3">

                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: loc.icon_color }}
                />

                <span className="text-sm text-zinc-700">
                  {loc.label}
                </span>

              </div>

              <button
                onClick={() => removeLocation(loc.id)}
                className="
            text-zinc-400
            transition
            hover:text-red-500
          "
              >
                <Trash2 size={16} />
              </button>

            </div>

          ))}

        </div>

        <div className="space-y-4">

          <div className="relative">

            <MapPin
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400"
            />

            <input
              placeholder="Nombre del lugar"

              value={label}
              onChange={(e) => setLabel(e.target.value)}

              className="
          h-14
          w-full

          rounded-2xl

          border
          border-zinc-200

          bg-zinc-50

          pl-12
          pr-4

          text-sm

          transition

          focus:border-black
          focus:bg-white
          focus:outline-none
        "
            />

          </div>

          <div className="grid grid-cols-2 gap-3">

            <input
              placeholder="Latitud"

              value={lat}
              onChange={(e) => setLat(e.target.value)}

              className="
          h-14

          rounded-2xl

          border
          border-zinc-200

          bg-zinc-50

          px-4

          text-sm

          transition

          focus:border-black
          focus:bg-white
          focus:outline-none
        "
            />

            <input
              placeholder="Longitud"

              value={lng}
              onChange={(e) => setLng(e.target.value)}

              className="
          h-14

          rounded-2xl

          border
          border-zinc-200

          bg-zinc-50

          px-4

          text-sm

          transition

          focus:border-black
          focus:bg-white
          focus:outline-none
        "
            />

          </div>

          <div className="flex items-center justify-between">

            <span className="text-sm text-zinc-700">
              Color del marcador
            </span>

<div className="relative h-12 w-12">

  <div
    className="
      h-full
      w-full
      rounded-full
      border
      border-zinc-200
      shadow-sm
    "
    style={{ backgroundColor: locColor }}
  />

  <input
    type="color"
    value={locColor}
    onChange={(e) => setLocColor(e.target.value)}
    className="
      absolute
      inset-0

      cursor-pointer

      opacity-0
    "
  />

</div>
          </div>

          <Button
            onClick={handleAddLocation}
            className="
        h-14
        w-full

        rounded-full

        bg-black

        text-base
        font-medium
        text-white

        transition

        hover:bg-zinc-800
      "
          >
            Agregar ubicación
          </Button>

        </div>

      </Card>

      <section className="flex items-center gap-5">


        <button
          onClick={handleSignOut}
          className="
          flex
          w-full
          items-center
          justify-center
          gap-2

          rounded-xl

          border
          border-red-200

          px-4
          py-2

          text-sm
          font-medium

          text-red-600

          transition

          hover:bg-red-50
        "
        >
          Cerrar sesión
        </button>

      </section>
    </div>
  );
}
