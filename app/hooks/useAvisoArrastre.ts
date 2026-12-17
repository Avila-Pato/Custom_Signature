// Aviso "arrastra un GIF fuera de la firma para quitarlo": se muestra
// solo hasta el primer arrastre y queda recordado en localStorage.

import { useSyncExternalStore } from "react";

const CLAVE = "firma:aviso-arrastrar-visto";
const EVENTO = "firma:aviso-visto";

const leer = () => localStorage.getItem(CLAVE) === "1";

const suscribir = (avisar: () => void) => {
  window.addEventListener("storage", avisar);
  window.addEventListener(EVENTO, avisar);
  return () => {
    window.removeEventListener("storage", avisar);
    window.removeEventListener(EVENTO, avisar);
  };
};

export const marcarAvisoVisto = () => {
  localStorage.setItem(CLAVE, "1");
  window.dispatchEvent(new Event(EVENTO));
};

// En el servidor se considera visto, para no mostrarlo y luego ocultarlo
export const useAvisoVisto = () => useSyncExternalStore(suscribir, leer, () => true);
