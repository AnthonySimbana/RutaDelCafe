"use client";

import { useRef, useState } from "react";
import { Camera, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface PhotoUploadProps {
  uploading: boolean;
  onUpload: (file: File, caption: string) => Promise<void>;
}

export function PhotoUpload({ uploading, onUpload }: PhotoUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [caption, setCaption] = useState("");

  const handleSelect = (f: File | undefined) => {
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const handleSubmit = async () => {
    if (!file) return;
    await onUpload(file, caption);
    setFile(null);
    setPreview(null);
    setCaption("");
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div className="space-y-3 rounded-2xl border border-dashed border-ink/25 p-4">
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={(e) => handleSelect(e.target.files?.[0])}
      />

      {preview ? (
        <div className="space-y-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={preview} alt="Vista previa del recuerdo" className="max-h-48 w-full rounded-xl object-cover" />
          <input
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Escribe un recuerdo de este momento..."
            className="w-full rounded-xl border border-ink/15 bg-paper px-3 py-2 text-sm placeholder:text-ink/35 focus:border-stamp focus:outline-none"
          />
          <div className="flex gap-2">
            <Button size="sm" onClick={handleSubmit} disabled={uploading}>
              {uploading ? <Loader2 size={14} className="animate-spin" /> : <Camera size={14} />}
              Guardar recuerdo
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                setFile(null);
                setPreview(null);
              }}
            >
              Cancelar
            </Button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => inputRef.current?.click()}
          className="flex w-full flex-col items-center gap-2 py-6 text-ink/50 hover:text-ink"
        >
          <Camera size={28} />
          <span className="text-sm">Toca para subir una foto juntos</span>
        </button>
      )}
    </div>
  );
}
