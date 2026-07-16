import { createBrowserClient } from "@supabase/ssr";

/**
 * Cliente de Supabase para usarse en Client Components ("use client").
 * Lee las credenciales públicas desde las variables de entorno.
 *
 * Nota: no se parametriza con el tipo `Database` porque nuestro archivo
 * lib/types/database.ts es una definición manual simplificada (no la
 * generada por `supabase gen types`), y su forma no calza con el genérico
 * estricto que espera supabase-js. El tipado de filas/columnas lo
 * seguimos obteniendo igual desde lib/types/database.ts en cada query de
 * lib/queries/*, así que no se pierde seguridad de tipos en la práctica.
 */
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
