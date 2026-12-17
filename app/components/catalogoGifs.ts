// Catálogo de imágenes disponibles en la galería (GIF o PNG).
// Los archivos viven en public/firmas/<carpeta>/<archivo>.<ext>.
// Para agregar uno nuevo: copia el archivo a esa carpeta y añádelo a CATALOGO.

export const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "https://tudominio.com";

export type Gif = {
  id: string;
  nombre: string;
  url: string;
  categoria: string;
};

// Logo fijo de la firma (no se mueve, solo cambia de tamaño)
export const LOGO = {
  nombre: "ORIONT",
  url: `${BASE_URL}/firmas/oriont-logo.gif`,
};

// Genera nombres numerados, p. ej. serie(1, 3, "personaje") → 01_personaje, 02_personaje, 03_personaje
const serie = (desde: number, hasta: number, sufijo: string) =>
  Array.from({ length: hasta - desde + 1 }, (_, i) => `${String(desde + i).padStart(2, "0")}_${sufijo}`);

type Categoria = {
  carpeta: string;
  archivos: string[];
  ext?: "gif" | "png"; // por defecto gif
  nombre?: (archivo: string, i: number) => string; // por defecto, el nombre del archivo
};

// Imágenes que el usuario puede arrastrar dentro de la firma
const CATALOGO: Record<string, Categoria> = {
  Reno: {
    carpeta: "tankiu",
    archivos: [
      "reno-reposo",
      "reno-navidad",
      "reno-celebrar",
      "reno-correr",
      "reno-vuelo",
      "reno-patada",
      "reno-hadouken",
    ],
  },
  Rudolph: {
    carpeta: "reno",
    archivos: ["rudolph-reposo", "rudolph-caminar", "rudolph-golpe", "rudolph-desmayo"],
  },
  Alien: {
    carpeta: "alien",
    archivos: ["percier-reposo", "percier-celebrar", "percier-capsula", "percier-muerte"],
  },
  Navidad: {
    carpeta: "enano",
    archivos: ["galleta-reposo-frente", "galleta-caminar-frente", "mono-nieve-reposo"],
  },
  Chanchito: {
    carpeta: "chanchito",
    archivos: ["chanchito-reposo", "chanchito-parado", "chanchito-muerte"],
  },
  Fantasma: {
    carpeta: "ghost",
    archivos: ["fantasma-reposo", "fantasma-ataque"],
  },
  Personajes: {
    carpeta: "original",
    archivos: serie(1, 22, "personaje"),
    ext: "png",
    nombre: (_, i) => `Personaje ${i + 1}`,
  },
  Bonus: {
    carpeta: "original",
    archivos: serie(23, 85, "bonus"),
    ext: "png",
    nombre: (_, i) => `Bonus ${i + 1}`,
  },
};

const titulo = (archivo: string) =>
  archivo.replace(/-/g, " ").replace(/^\w/, (c) => c.toUpperCase());

export const GIFS_PREDEFINIDOS: Gif[] = Object.entries(CATALOGO).flatMap(
  ([categoria, { carpeta, archivos, ext = "gif", nombre = titulo }]) =>
    archivos.map((archivo, i) => {
      const ruta = `${carpeta}/${archivo}`;
      return {
        id: ruta,
        nombre: nombre(archivo, i),
        url: `${BASE_URL}/firmas/${ruta}.${ext}`,
        categoria,
      };
    }),
);

export const CATEGORIA_SUBIDOS = "Subidos";
