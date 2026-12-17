// Mensaje breve para el usuario ("Firma copiada", errores de subida...).

import { useCallback, useState } from "react";

export function useMensaje(duracion = 3000) {
  const [mensaje, setMensaje] = useState<string | null>(null);

  const avisar = useCallback(
    (texto: string) => {
      setMensaje(texto);
      setTimeout(() => setMensaje(null), duracion);
    },
    [duracion],
  );

  return { mensaje, avisar };
}
