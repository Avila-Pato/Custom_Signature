// Sección "Vista previa": la firma editable donde se sueltan, mueven y
// quitan los GIFs.

import type { DragEvent } from "react";
import { s } from "@/app/components/StilosFirmas";
import { stickerDesde } from "@/app/lib/firma/dom";

type EventosArrastre = {
  onDragStart: (e: DragEvent<HTMLDivElement>) => void;
  onDragOver: (e: DragEvent<HTMLDivElement>) => void;
  onDragLeave: (e: DragEvent<HTMLDivElement>) => void;
  onDrop: (e: DragEvent<HTMLDivElement>) => void;
  onDragEnd: () => void;
};

type Props = {
  html: string;
  arrastrando: boolean;
  arrastrandoSticker: boolean;
  eventos: EventosArrastre;
  onSeleccionar: (uid: string | null) => void;
  mostrarAviso: boolean;
};

export function VistaPrevia({
  html,
  arrastrando,
  arrastrandoSticker,
  eventos,
  onSeleccionar,
  mostrarAviso,
}: Props) {
  return (
    <>
      <h2 style={s.h2}>Vista previa</h2>
      <div style={s.preview}>
        <div
          className={`firma-editor${arrastrando ? " arrastrando" : ""}`}
          // Ocupa solo el tamaño de la firma: soltar en el espacio vacío
          // del recuadro cuenta como "fuera" y quita el GIF
          style={{ display: "inline-block", verticalAlign: "top" }}
          {...eventos}
          onClick={(e) => onSeleccionar(stickerDesde(e.target)?.dataset.uid ?? null)}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>

      {mostrarAviso && (
        <p style={arrastrandoSticker ? s.ayudaQuitar : s.ayuda}>
          {arrastrandoSticker
            ? "Suelta fuera de la firma para quitarlo, o en otra zona para moverlo."
            : "Arrastra un GIF fuera de la firma para quitarlo."}
        </p>
      )}
    </>
  );
}
