// GIFs colocados en la firma: agregar, mover, quitar, seleccionar y
// el alto de cada zona. Supr/Retroceso quitan el seleccionado.

import { useCallback, useEffect, useRef, useState } from "react";
import type { Gif } from "@/app/components/catalogoGifs";
import { ALTOS_INICIALES, ZONA_POR_DEFECTO } from "@/app/lib/firma/config";
import type { Sticker, Zona } from "@/app/lib/firma/tipos";

export function useStickers() {
  const [stickers, setStickers] = useState<Sticker[]>([]);
  const [altos, setAltos] = useState<Record<Zona, number>>(ALTOS_INICIALES);
  const [seleccionado, setSeleccionado] = useState<string | null>(null);
  const contador = useRef(0);

  const agregar = useCallback((g: Gif, zona: Zona = ZONA_POR_DEFECTO) => {
    const uid = `st-${++contador.current}`;
    setStickers((prev) => [...prev, { uid, nombre: g.nombre, url: g.url, zona }]);
    setSeleccionado(uid);
  }, []);

  // Al mover, el GIF queda al final de la zona de destino
  const mover = useCallback((uid: string, zona: Zona) => {
    setStickers((prev) => {
      const st = prev.find((x) => x.uid === uid);
      return st ? [...prev.filter((x) => x.uid !== uid), { ...st, zona }] : prev;
    });
  }, []);

  const quitar = useCallback((uid: string) => {
    setStickers((prev) => prev.filter((st) => st.uid !== uid));
    setSeleccionado((sel) => (sel === uid ? null : sel));
  }, []);

  const cambiarAlto = useCallback((zona: Zona, alto: number) => {
    setAltos((a) => ({ ...a, [zona]: alto }));
  }, []);

  // Supr o Retroceso quitan el GIF seleccionado (salvo mientras se escribe)
  useEffect(() => {
    if (!seleccionado) return;
    const alTeclear = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("input, textarea, select, [contenteditable]")) return;
      if (e.key === "Delete" || e.key === "Backspace") {
        e.preventDefault();
        quitar(seleccionado);
      } else if (e.key === "Escape") {
        setSeleccionado(null);
      }
    };
    window.addEventListener("keydown", alTeclear);
    return () => window.removeEventListener("keydown", alTeclear);
  }, [seleccionado, quitar]);

  return { stickers, altos, seleccionado, setSeleccionado, agregar, mover, quitar, cambiarAlto };
}
