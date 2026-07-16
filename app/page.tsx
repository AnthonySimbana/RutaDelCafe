import Link from "next/link";

export default function InicioPage() {
  return (
    <main className="min-h-screen">
      {/* HERO */}
      <section className="relative mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-6 text-center">

    <span className="rounded-full border border-zinc-200 bg-white px-5 py-2 text-xs tracking-widest text-zinc-500">
        TU MOMENTO
    </span>

    <h1 className="mt-8 text-6xl font-black tracking-tight">
        El Pasaporte
        <br />
        del Café
    </h1>

    <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-500">
        Tu diario para guardar cada cafetería,
        fotografía y recuerdo compartido.
    </p>

    <Link
        href="/login"
        className="mt-10 rounded-full bg-black px-8 py-4 text-white"
    >
        Empezar
    </Link>

</section>     
      <footer className="border-t border-ink/10 py-8 text-center text-xs text-ink/40">
        Proyecto personal inspirado en la iniciativa "Pasaporte del Café" de Quito.
      </footer>
    </main>
  );
}

function Stat({
  label,
  value,
  span,
  link,
}: {
  label: string;
  value: string;
  span?: boolean;
  link?: string;
}) {
  const content = (
    <div className={`rounded-2xl border border-ink/10 bg-paper p-4 ${span ? "col-span-3" : ""}`}>
      <p className="font-display text-2xl font-bold text-stamp">{value}</p>
      <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-ink/50">{label}</p>
    </div>
  );
  return link ? <Link href={link}>{content}</Link> : content;
}

function HowStep({ stamp, title, text }: { stamp: React.ReactNode; title: string; text: string }) {
  return (
    <div className="flex flex-col items-start gap-3">
      {stamp}
      <h3 className="font-display text-lg font-semibold text-ink">{title}</h3>
      <p className="text-sm leading-relaxed text-ink/65">{text}</p>
    </div>
  );
}
