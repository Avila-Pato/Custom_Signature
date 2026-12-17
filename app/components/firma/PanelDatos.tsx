// Sección "Datos" y "Logo": nombre, cargo, correo y tamaño del logo.

import { s } from "@/app/components/StilosFirmas";
import { LOGO_MAX, LOGO_MIN } from "@/app/lib/firma/config";
import type { DatosPersona } from "@/app/lib/firma/tipos";

type Props = {
  datos: DatosPersona;
  onCambiar: (campo: keyof DatosPersona, valor: string) => void;
  logoAncho: number;
  logoAlto: number;
  onLogoAncho: (ancho: number) => void;
};

const CAMPOS: { campo: keyof DatosPersona; etiqueta: string; tipo?: string }[] = [
  { campo: "nombre", etiqueta: "Nombre" },
  { campo: "cargo", etiqueta: "Cargo" },
  { campo: "email", etiqueta: "Correo", tipo: "email" },
];

export function PanelDatos({ datos, onCambiar, logoAncho, logoAlto, onLogoAncho }: Props) {
  return (
    <>
      <h2 style={s.h2}>Datos</h2>
      {CAMPOS.map(({ campo, etiqueta, tipo }) => (
        <label key={campo} style={s.label}>
          {etiqueta}
          <input
            style={s.input}
            type={tipo}
            value={datos[campo]}
            onChange={(e) => onCambiar(campo, e.target.value)}
          />
        </label>
      ))}

      <h2 style={s.h2}>Logo</h2>
      <label style={s.label}>
        Tamaño del logo: {logoAncho} × {logoAlto}px
        <input
          type="range"
          min={LOGO_MIN}
          max={LOGO_MAX}
          step={10}
          value={logoAncho}
          onChange={(e) => onLogoAncho(Number(e.target.value))}
        />
      </label>
    </>
  );
}
