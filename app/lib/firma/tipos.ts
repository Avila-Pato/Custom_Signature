// Tipos compartidos del editor de firma.

// Zonas de la firma donde se pueden soltar GIFs (ver ZONAS en config.ts)
export type Zona = "nombre" | "abajo" | "derecha";

// Datos de la persona que firma
export type DatosPersona = {
  nombre: string;
  cargo: string;
  email: string;
};

// GIF colocado en la firma
export type Sticker = {
  uid: string;
  nombre: string;
  url: string;
  zona: Zona;
};

// GIF con su tamaño final en píxeles, listo para la plantilla
export type StickerMedido = Sticker & { ancho: number; alto: number };

// Todo lo que necesita la plantilla para armar la firma
export type DatosFirma = DatosPersona & {
  logoAncho: number;
  logoAlto: number;
  stickers: StickerMedido[];
};

// Opciones de la vista previa: marca las zonas y los GIFs para poder
// arrastrarlos. La firma que se descarga o copia va sin estas marcas (null).
export type ModoEditor = { seleccionado: string | null } | null;
