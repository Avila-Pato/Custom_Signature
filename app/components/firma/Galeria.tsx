// Sección "GIFs": pestañas por categoría, miniaturas para arrastrar o
// agregar con clic, y el botón para subir un GIF propio.

import { useMemo, useState, type DragEvent } from "react";
import { s } from "@/app/components/StilosFirmas";
import { CATEGORIA_SUBIDOS, type Gif } from "@/app/components/catalogoGifs";
import { useSubirGif } from "@/app/hooks/useSubirGif";

type Props = {
  gifs: Gif[];
  onAgregar: (g: Gif) => void;
  onArrastrar: (e: DragEvent, g: Gif) => void;
  onFinArrastre: () => void;
  onSubido: (g: Gif) => void;
  avisar: (texto: string) => void;
};

export function Galeria({ gifs, onAgregar, onArrastrar, onFinArrastre, onSubido, avisar }: Props) {
  const [categoria, setCategoria] = useState(gifs[0]?.categoria ?? "");
  const categorias = useMemo(() => [...new Set(gifs.map((g) => g.categoria))], [gifs]);
  const visibles = gifs.filter((g) => g.categoria === categoria);

  const { subiendo, inputFile, abrirSelector, subir } = useSubirGif({
    avisar,
    onSubido: (g) => {
      onSubido(g);
      setCategoria(CATEGORIA_SUBIDOS);
    },
  });

  return (
    <>
      <h2 style={s.h2}>GIFs</h2>
      <p style={s.ayuda}>Arrastra un GIF a una zona de la firma, o haz clic para agregarlo a la derecha.</p>

      <div style={s.tabs}>
        {categorias.map((c) => (
          <button
            key={c}
            onClick={() => setCategoria(c)}
            style={{ ...s.tab, ...(c === categoria ? s.tabActiva : {}) }}
          >
            {c}
          </button>
        ))}
      </div>

      <div style={s.galeria}>
        {visibles.map((g) => (
          <button
            key={g.id}
            draggable
            onDragStart={(e) => onArrastrar(e, g)}
            onDragEnd={onFinArrastre}
            onClick={() => onAgregar(g)}
            title={g.nombre}
            style={s.gifBtn}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={g.url} alt={g.nombre} draggable={false} style={s.gifThumb} />
          </button>
        ))}
        <button onClick={abrirSelector} disabled={subiendo} style={{ ...s.gifBtn, ...s.gifSubir }}>
          {subiendo ? "Subiendo…" : "+ Subir GIF"}
        </button>
        <input
          ref={inputFile}
          type="file"
          accept="image/gif"
          hidden
          onChange={(e) => e.target.files?.[0] && subir(e.target.files[0])}
        />
      </div>
    </>
  );
}
