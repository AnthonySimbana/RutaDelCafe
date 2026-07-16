"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/Button";
import {
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
} from "lucide-react";

export function AuthForm() {
  const supabase = createClient();
  const router = useRouter();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setInfo(null);

    if (mode === "signin") {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setError(error.message);
      else router.push("/mapa");
    } else {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: fullName } },
      });
      if (error) setError(error.message);
      else setInfo("Cuenta creada. Revisa tu correo para confirmar (si aplica) e inicia sesión.");
    }

    setLoading(false);
  };
  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      {mode === "signup" && (
        <div>

          <label className="mb-2 block text-sm font-medium text-zinc-700">
            Nombre
          </label>

          <div className="relative">

            <User
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400"
            />

            <input
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Anthony Simbaña"
              className="h-14 w-full rounded-2xl border border-zinc-200 bg-zinc-50 pl-12 pr-4 text-sm transition focus:border-black focus:bg-white focus:outline-none"
            />

          </div>

        </div>
      )}

      <div>

        <label className="mb-2 block text-sm font-medium text-zinc-700">
          Correo electrónico
        </label>

        <div className="relative">

          <Mail
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400"
          />

          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="correo@ejemplo.com"
            className="h-14 w-full rounded-2xl border border-zinc-200 bg-zinc-50 pl-12 pr-4 text-sm transition focus:border-black focus:bg-white focus:outline-none"
          />

        </div>

      </div>

      <div>

        <label className="mb-2 block text-sm font-medium text-zinc-700">
          Contraseña
        </label>

        <div className="relative">

          <Lock
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400"
          />

          <input
            type={showPassword ? "text" : "password"}
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="h-14 w-full rounded-2xl border border-zinc-200 bg-zinc-50 pl-12 pr-12 text-sm transition focus:border-black focus:bg-white focus:outline-none"
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500"
          >
            {showPassword ? (
              <EyeOff size={18} />
            ) : (
              <Eye size={18} />
            )}
          </button>

        </div>

      </div>

      {error && (
        <div className="rounded-2xl bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      {info && (
        <div className="rounded-2xl bg-green-50 p-4 text-sm text-green-700">
          {info}
        </div>
      )}

      <Button
        type="submit"
        disabled={loading}
        className="h-14 w-full rounded-full bg-black text-base font-medium text-white transition hover:scale-[1.01] hover:bg-zinc-800"
      >
        {loading
          ? "Ingresando..."
          : mode === "signin"
            ? "Iniciar sesión"
            : "Crear cuenta"}
      </Button>

      <div className="pt-2 text-center">

        <button
          type="button"
          onClick={() =>
            setMode(mode === "signin" ? "signup" : "signin")
          }
          className="text-sm text-zinc-500 transition hover:text-black"
        >
          {mode === "signin"
            ? "¿No tienes cuenta? Crear una"
            : "Ya tengo una cuenta"}
        </button>

      </div>

    </form>
  );


}
