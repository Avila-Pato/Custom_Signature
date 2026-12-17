// Arrastrar y soltar en la vista previa:
// - desde la galería a una zona → agrega el GIF
// - de una zona a otra → lo mueve
// - de la firma hacia afuera → lo quita (Esc o soltar fuera de la ventana no lo quita)

import { useEffect, useRef, useState, type DragEvent } from "react";
import type { Gif } from "@/app/components/catalogoGifs";
import { ZONA_POR_DEFECTO } from "@/app/lib/firma/config";
import { stickerDesde, zonaDesde } from "@/app/lib/firma/dom";
import type { Zona } from "@/app/lib/firma/tipos";
import { marcarAvisoVisto } from "./useAvisoArrastre";

type Carga = { tipo?: "gif" | "sticker"; id?: string; uid?: string };

const leerCarga = (e: DragEvent): Carga | null => {
  try {
    return JSON.parse(e.dataTransfer.getData("text/plain"));
  } catch {
    return null;
  }
};

type Opciones = {
  gifs: Gif[];
  agregar: (g: Gif, zona: Zona) => void;
  mover: (uid: string, zona: Zona) => void;
  quitar: (uid: string) => void;
};

export function useArrastre({ gifs, agregar, mover, quitar }: Opciones) {
  // Hay algo arrastrándose (muestra las zonas)
  const [arrastrando, setArrastrando] = useState(false);
  // Lo que se arrastra es un GIF que ya está en la firma
  const [arrastrandoSticker, setArrastrandoSticker] = useState(false);
  const arrastreUid = useRef<string | null>(null);
  const zonaSobre = useRef<HTMLElement | null>(null);

  // Resalta la zona sobre la que está el cursor (directo en el DOM, para
  // no redibujar la firma en medio del arrastre)
  const marcarZona = (el: HTMLElement | null) => {
    if (zonaSobre.current === el) return;
    zonaSobre.current?.classList.remove("sobre");
    el?.classList.add("sobre");
    zonaSobre.current = el;
  };

  const finArrastre = () => {
    if (arrastreUid.current) marcarAvisoVisto();
    setArrastrando(false);
    setArrastrandoSticker(false);
    arrastreUid.current = null;
    marcarZona(null);
  };

  // Mientras se arrastra un GIF de la firma, toda la página acepta el
  // soltado: si cae fuera de la firma, el GIF se quita.
  useEffect(() => {
    if (!arrastrandoSticker) return;
    const alPasar = (e: globalThis.DragEvent) => {
      e.preventDefault();
      if (e.dataTransfer) e.dataTransfer.dropEffect = "move";
    };
    const alSoltar = (e: globalThis.DragEvent) => {
      // Dentro de la firma lo resuelve alSoltarEnFirma (mover de zona)
      if ((e.target as Element | null)?.closest?.(".firma-editor")) return;
      e.preventDefault();
      if (arrastreUid.current) quitar(arrastreUid.current);
      arrastreUid.current = null;
      marcarAvisoVisto();
      setArrastrando(false);
      setArrastrandoSticker(false);
    };
    document.addEventListener("dragover", alPasar);
    document.addEventListener("drop", alSoltar);
    return () => {
      document.removeEventListener("dragover", alPasar);
      document.removeEventListener("drop", alSoltar);
    };
  }, [arrastrandoSticker, quitar]);

  // --- Desde la galería ---

  const arrastrarGif = (e: DragEvent, g: Gif) => {
    e.dataTransfer.setData("text/plain", JSON.stringify({ tipo: "gif", id: g.id }));
    e.dataTransfer.effectAllowed = "copy";
    setArrastrando(true);
  };

  // --- Dentro de la vista previa ---

  const alIniciarEnFirma = (e: DragEvent<HTMLDivElement>) => {
    const img = stickerDesde(e.target);
    if (!img) {
      // El logo y el texto no se arrastran
      e.preventDefault();
      return;
    }
    e.dataTransfer.setData("text/plain", JSON.stringify({ tipo: "sticker", uid: img.dataset.uid }));
    e.dataTransfer.effectAllowed = "move";
    // No se cambia la selección aquí: eso redibujaría la firma y podría
    // cortar el arrastre en algunos navegadores.
    arrastreUid.current = img.dataset.uid ?? null;
    setArrastrando(true);
    setArrastrandoSticker(true);
  };

  const alPasarEnFirma = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    marcarZona(zonaDesde(e.target));
  };

  const alSalirDeFirma = (e: DragEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) marcarZona(null);
  };

  const alSoltarEnFirma = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    // Si se suelta fuera de una zona, va a la zona por defecto
    const zona = (zonaDesde(e.target)?.dataset.zona as Zona | undefined) ?? ZONA_POR_DEFECTO;
    finArrastre();

    const carga = leerCarga(e);
    if (carga?.tipo === "gif") {
      const g = gifs.find((x) => x.id === carga.id);
      if (g) agregar(g, zona);
    } else if (carga?.tipo === "sticker" && carga.uid) {
      mover(carga.uid, zona);
    }
  };

  return {
    arrastrando,
    arrastrandoSticker,
    arrastrarGif,
    finArrastre,
    // Eventos para el contenedor de la vista previa
    eventosFirma: {
      onDragStart: alIniciarEnFirma,
      onDragOver: alPasarEnFirma,
      onDragLeave: alSalirDeFirma,
      onDrop: alSoltarEnFirma,
      onDragEnd: finArrastre,
    },
  };
}
