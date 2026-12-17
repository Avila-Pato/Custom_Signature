// Proporción real (alto / ancho) de cada imagen, para no deformarlas.
// Carga cada URL una sola vez.

import { useEffect, useRef, useState } from "react";

export function useProporciones(urls: string[]) {
  const [ratios, setRatios] = useState<Record<string, number>>({});
  const pedidos = useRef(new Set<string>());

  useEffect(() => {
    for (const url of urls) {
      if (pedidos.current.has(url)) continue;
      pedidos.current.add(url);
      const img = new Image();
      img.onload = () => {
        if (img.naturalWidth > 0) {
          setRatios((r) => ({ ...r, [url]: img.naturalHeight / img.naturalWidth }));
        }
      };
      img.src = url;
    }
  }, [urls]);

  // Mientras no carga, se asume cuadrada
  return (url: string) => ratios[url] ?? 1;
}
