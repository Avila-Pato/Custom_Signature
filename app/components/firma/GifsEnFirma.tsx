// Sección "GIFs en la firma": una fila por zona con sus miniaturas,
// la × para quitar y el alto de la zona.

import { s } from "@/app/components/StilosFirmas";
import { ZONAS } from "@/app/lib/firma/config";
import type { StickerMedido, Zona } from "@/app/lib/firma/tipos";

type Props = {
  stickers: StickerMedido[];
  altos: Record<Zona, number>;
  seleccionado: string | null;
  onSeleccionar: (uid: string) => void;
  onQuitar: (uid: string) => void;
  onCambiarAlto: (zona: Zona, alto: number) => void;
};

export function GifsEnFirma({
  stickers,
  altos,
  seleccionado,
  onSeleccionar,
  onQuitar,
  onCambiarAlto,
}: Props) {
  if (stickers.length === 0) return null;

  return (
    <>
      <h2 style={s.h2}>GIFs en la firma</h2>
      {ZONAS.map((z) => {
        const enZona = stickers.filter((st) => st.zona === z.id);
        return (
          <div key={z.id} style={s.zonaFila}>
            <span style={s.zonaNombre}>{z.nombre}</span>
            <div style={s.zonaDetalle}>
              <div style={s.chips}>
                {enZona.length === 0 && <span style={s.chipVacio}>Vacía</span>}
                {enZona.map((st) => (
                  <div
                    key={st.uid}
                    title={st.nombre}
                    onClick={() => onSeleccionar(st.uid)}
                    style={{ ...s.chip, ...(st.uid === seleccionado ? s.chipActivo : {}) }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={st.url} alt={st.nombre} style={s.gifThumb} />
                    <button
                      aria-label={`Quitar ${st.nombre}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onQuitar(st.uid);
                      }}
                      style={s.chipQuitar}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
              {enZona.length > 0 && (
                <label style={s.zonaTamano}>
                  Alto
                  <input
                    type="range"
                    min={z.min}
                    max={z.max}
                    step={2}
                    value={altos[z.id]}
                    onChange={(e) => onCambiarAlto(z.id, Number(e.target.value))}
                    style={{ flex: 1 }}
                  />
                  {altos[z.id]}px
                </label>
              )}
            </div>
          </div>
        );
      })}
    </>
  );
}
