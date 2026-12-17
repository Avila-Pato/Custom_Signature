// Valores fijos de la firma: colores, dirección, tamaños y zonas.

import type { DatosPersona, Zona } from "./tipos";

export const DATOS_INICIALES: DatosPersona = {
  nombre: "Patricio Avila",
  cargo: "Developer Full Stack",
  email: "patricio.avila@oriont.cl",
};

export const LOGO_ANCHO_INICIAL = 160;
export const LOGO_MIN = 80;
export const LOGO_MAX = 240;

export const COLORES = {
  nombre: "#1f2a44",
  cargo: "#2a7fc1",
  linea: "#3b8fd1",
  texto: "#1f2a44",
  direccion: "#777777",
};

export const DIRECCION = [
  "Avenida del Valle Norte N°945 Oficina 3604,",
  "Ciudad Empresarial, Huechuraba Santiago",
];

// Zonas de la firma donde se pueden soltar GIFs.
// Son celdas de tabla y no posiciones libres, porque Outlook y Gmail
// ignoran el posicionamiento absoluto en las firmas.
// Todos los GIFs de una zona comparten la misma altura y van en una
// sola fila, para que la firma se vea pareja.
export const ZONAS: { id: Zona; nombre: string; min: number; max: number; inicial: number }[] = [
  { id: "nombre", nombre: "Junto al nombre", min: 16, max: 32, inicial: 24 },
  { id: "abajo", nombre: "Bajo la dirección", min: 20, max: 56, inicial: 32 },
  { id: "derecha", nombre: "A la derecha", min: 32, max: 96, inicial: 48 },
];

// Zona donde cae un GIF agregado con clic o soltado fuera de una zona
export const ZONA_POR_DEFECTO: Zona = "derecha";

export const ALTOS_INICIALES = Object.fromEntries(ZONAS.map((z) => [z.id, z.inicial])) as Record<
  Zona,
  number
>;
