// Descargar la firma como archivo .htm o copiarla al portapapeles.

import { esc } from "./plantilla";

export function descargarFirma(html: string, nombre: string) {
  const doc = `<!DOCTYPE html>
    <html><head><meta charset="utf-8"><title>Firma ${esc(nombre)}</title></head>
    <body>${html}</body></html>`;
  const blob = new Blob([doc], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `firma-${nombre.toLowerCase().trim().replace(/\s+/g, "-") || "oriont"}.htm`;
  a.click();
  URL.revokeObjectURL(url);
}

// Copia como HTML, para que se pegue con formato en Outlook o Gmail.
// Devuelve false si el navegador no lo permitió.
export async function copiarFirma(html: string) {
  try {
    if (typeof ClipboardItem !== "undefined") {
      await navigator.clipboard.write([
        new ClipboardItem({
          "text/html": new Blob([html], { type: "text/html" }),
          "text/plain": new Blob([html], { type: "text/plain" }),
        }),
      ]);
    } else {
      await navigator.clipboard.writeText(html);
    }
    return true;
  } catch {
    return false;
  }
}
