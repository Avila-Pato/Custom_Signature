// Plantilla HTML de la firma.
// Usa tablas y estilos en línea porque es lo único que respetan los
// clientes de correo (Outlook, Gmail, etc.).

import { LOGO } from "@/app/components/catalogoGifs";
import { COLORES, DIRECCION } from "./config";
import type { DatosFirma, ModoEditor, StickerMedido, Zona } from "./tipos";

export const esc = (texto: string) =>
  texto
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

function imgSticker(st: StickerMedido, editor: ModoEditor) {
  const marca = editor ? ` data-uid="${st.uid}" draggable="true"` : "";
  const resalte =
    editor?.seleccionado === st.uid ? " outline:2px solid #2a7fc1; outline-offset:2px;" : "";
  return `<img src="${esc(st.url)}" width="${st.ancho}" height="${st.alto}" alt="${esc(st.nombre)}"${marca}
        style="display:inline-block; border:0; width:${st.ancho}px; height:${st.alto}px; vertical-align:middle; margin:0 4px 0 0; image-rendering:pixelated;${resalte}" />`;
}

export function buildFirma(
  { nombre, cargo, email, logoAncho, logoAlto, stickers }: DatosFirma,
  editor: ModoEditor = null,
) {
  // En la firma final una zona vacía no se escribe; en el editor
  // siempre existe para poder soltar GIFs en ella.
  const zona = (id: Zona, abrir: (attr: string) => string, cerrar: string) => {
    const contenido = stickers
      .filter((st) => st.zona === id)
      .map((st) => imgSticker(st, editor))
      .join("");
    if (!contenido && !editor) return "";
    return `${abrir(editor ? ` data-zona="${id}"` : "")}${contenido}${cerrar}`;
  };

  return `
<table cellpadding="0" cellspacing="0" border="0" style="font-family: Arial, Helvetica, sans-serif; border-collapse: collapse;">
  <tr>
    <td style="padding: 0 18px 0 0; vertical-align: middle;">
      <img src="${esc(LOGO.url)}" width="${logoAncho}" height="${logoAlto}" alt="${esc(LOGO.nombre)}"
        style="display:block; border:0; width:${logoAncho}px; height:${logoAlto}px;" />
    </td>
    <td style="width: 2px; background-color: ${COLORES.linea}; font-size: 0; line-height: 0;">&nbsp;</td>
    <td style="padding: 0 0 0 18px; vertical-align: top; white-space: nowrap;">
      <div style="font-size: 18px; font-weight: bold; color: ${COLORES.nombre}; margin: 0; white-space: nowrap;">${esc(nombre)}${zona(
        "nombre",
        (a) => `<span${a} style="display:inline-block; vertical-align:middle; margin:0 0 0 8px; white-space:nowrap;">`,
        "</span>",
      )}</div>
      <div style="font-size: 13px; font-weight: bold; color: ${COLORES.cargo}; margin: 2px 0 0 0;">${esc(cargo)}</div>
      <div style="font-size: 11px; font-weight: bold; color: ${COLORES.texto}; letter-spacing: 1px; margin: 2px 0 12px 0;">ORIONT</div>
      <a href="mailto:${esc(email)}" style="font-size: 12px; color: ${COLORES.texto}; text-decoration: underline;">${esc(email)}</a>
      <div style="font-size: 10px; color: ${COLORES.direccion}; margin: 8px 0 0 0; line-height: 15px;">
        ${DIRECCION.map(esc).join("<br/>")}
      </div>
      ${zona("abajo", (a) => `<div${a} style="margin: 8px 0 0 0; white-space: nowrap; line-height: 0;">`, "</div>")}
    </td>
    ${zona("derecha", (a) => `<td${a} style="padding: 0 0 0 18px; vertical-align: middle; white-space: nowrap;">`, "</td>")}
  </tr>
</table>`.trim();
}
