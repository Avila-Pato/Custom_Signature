"use client";


import { useMemo, useState } from "react";
import { s } from "./components/StilosFirmas";
import { GIFS_PREDEFINIDOS, LOGO, type Gif } from "./components/catalogoGifs";
import { AccionesFirma } from "./components/firma/AccionesFirma";
import { Galeria } from "./components/firma/Galeria";
import { GifsEnFirma } from "./components/firma/GifsEnFirma";
import { PanelDatos } from "./components/firma/PanelDatos";
import { VistaPrevia } from "./components/firma/VistaPrevia";
import { useArrastre } from "./hooks/useArrastre";
import { useAvisoVisto } from "./hooks/useAvisoArrastre";
import { useMensaje } from "./hooks/useMensaje";
import { useProporciones } from "./hooks/useProporciones";
import { useStickers } from "./hooks/useStickers";
import { DATOS_INICIALES, LOGO_ANCHO_INICIAL } from "./lib/firma/config";
import { buildFirma } from "./lib/firma/plantilla";
import type { DatosFirma, DatosPersona, StickerMedido } from "./lib/firma/tipos";

export default function FirmaEditorPage() {
  // --- Estado ---
  const [datos, setDatos] = useState<DatosPersona>(DATOS_INICIALES);
  const [logoAncho, setLogoAncho] = useState(LOGO_ANCHO_INICIAL);
  const [gifs, setGifs] = useState<Gif[]>(GIFS_PREDEFINIDOS);

  const { mensaje, avisar } = useMensaje();
  const stickers = useStickers();
  const arrastre = useArrastre({
    gifs,
    agregar: stickers.agregar,
    mover: stickers.mover,
    quitar: stickers.quitar,
  });
  const avisoVisto = useAvisoVisto();

  // --- Medidas: cada GIF toma el alto de su zona y el ancho de su proporción ---
  const urls = useMemo(() => [LOGO.url, ...gifs.map((g) => g.url)], [gifs]);
  const ratioDe = useProporciones(urls);
  const logoAlto = Math.round(logoAncho * ratioDe(LOGO.url));

  const stickersMedidos: StickerMedido[] = stickers.stickers.map((st) => {
    const alto = stickers.altos[st.zona];
    return { ...st, alto, ancho: Math.round(alto / ratioDe(st.url)) };
  });

  // --- Firma: versión final (descargar/copiar) y versión editable ---
  const firma: DatosFirma = { ...datos, logoAncho, logoAlto, stickers: stickersMedidos };
  const html = buildFirma(firma);
  const htmlEditor = buildFirma(firma, { seleccionado: stickers.seleccionado });

  return (
    <main style={s.main}>
      <h1 style={s.h1}>Generador de firma Oriont</h1>

      <div style={s.grid}>
        {/* Panel de edición */}
        <section style={s.panel}>
          <PanelDatos
            datos={datos}
            onCambiar={(campo, valor) => setDatos((d) => ({ ...d, [campo]: valor }))}
            logoAncho={logoAncho}
            logoAlto={logoAlto}
            onLogoAncho={setLogoAncho}
          />
          <Galeria
            gifs={gifs}
            onAgregar={(g) => stickers.agregar(g)}
            onArrastrar={arrastre.arrastrarGif}
            onFinArrastre={arrastre.finArrastre}
            onSubido={(g) => {
              setGifs((prev) => [...prev, g]);
              stickers.agregar(g);
            }}
            avisar={avisar}
          />
        </section>

        {/* Vista previa */}
        <section style={s.panel}>
          <VistaPrevia
            html={htmlEditor}
            arrastrando={arrastre.arrastrando}
            arrastrandoSticker={arrastre.arrastrandoSticker}
            eventos={arrastre.eventosFirma}
            onSeleccionar={stickers.setSeleccionado}
            mostrarAviso={stickersMedidos.length > 0 && !avisoVisto}
          />
          <GifsEnFirma
            stickers={stickersMedidos}
            altos={stickers.altos}
            seleccionado={stickers.seleccionado}
            onSeleccionar={stickers.setSeleccionado}
            onQuitar={stickers.quitar}
            onCambiarAlto={stickers.cambiarAlto}
          />
          <AccionesFirma html={html} nombre={datos.nombre} mensaje={mensaje} avisar={avisar} />
        </section>
      </div>
    </main>
  );
}
