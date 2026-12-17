// Subida de un GIF propio a /api/upload (Vercel Blob).

import { useRef, useState } from "react";
import { CATEGORIA_SUBIDOS, type Gif } from "@/app/components/catalogoGifs";
import { MAX_BYTES } from "@/app/components/limites";

type Opciones = {
  avisar: (texto: string) => void;
  onSubido: (gif: Gif) => void;
};

export function useSubirGif({ avisar, onSubido }: Opciones) {
  const [subiendo, setSubiendo] = useState(false);
  const inputFile = useRef<HTMLInputElement>(null);

  const subir = async (file: File) => {
    if (file.type !== "image/gif") return avisar("Solo se aceptan archivos .gif");
    if (file.size > MAX_BYTES) return avisar("El GIF debe pesar menos de 1 MB");

    setSubiendo(true);
    try {
      const form = new FormData();
      form.append("file", file);

      const res = await fetch("/api/upload", { method: "POST", body: form });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error ?? "Error de estado");

      onSubido({
        id: data.url,
        nombre: file.name,
        url: data.url as string,
        categoria: CATEGORIA_SUBIDOS,
      });
      avisar("GIF subido");
    } catch (e) {
      avisar(e instanceof Error ? e.message : "Error al subir");
    } finally {
      setSubiendo(false);
      if (inputFile.current) inputFile.current.value = "";
    }
  };

  return {
    subiendo,
    inputFile,
    abrirSelector: () => inputFile.current?.click(),
    subir,
  };
}
