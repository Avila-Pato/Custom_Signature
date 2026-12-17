// Botones "Descargar firma" y "Copiar firma", y el mensaje de resultado.

import { s } from "@/app/components/StilosFirmas";
import { copiarFirma, descargarFirma } from "@/app/lib/firma/exportar";

type Props = {
  html: string;
  nombre: string;
  mensaje: string | null;
  avisar: (texto: string) => void;
};

export function AccionesFirma({ html, nombre, mensaje, avisar }: Props) {
  const copiar = async () => {
    const ok = await copiarFirma(html);
    avisar(ok ? "Firma copiada al portapapeles" : "No se pudo copiar la firma");
  };

  return (
    <>
      <div style={s.acciones}>
        <button style={s.btnPrimario} onClick={() => descargarFirma(html, nombre)}>
          Descargar firma (.htm)
        </button>
        <button style={s.btnSecundario} onClick={copiar}>
          Copiar firma
        </button>
      </div>
      {mensaje && <p style={s.mensaje}>{mensaje}</p>}
    </>
  );
}
