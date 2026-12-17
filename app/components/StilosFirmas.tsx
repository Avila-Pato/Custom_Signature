



export const s: Record<string, React.CSSProperties> = {
    main: { maxWidth: 1100, margin: '0 auto', padding: 32, fontFamily: 'system-ui, sans-serif', color: '#1f2a44' },
    h1: { fontSize: 24, marginBottom: 24 },
    h2: { fontSize: 14, textTransform: 'uppercase', letterSpacing: 1, color: '#2a7fc1', margin: '8px 0' },
    grid: { display: 'grid', gridTemplateColumns: 'minmax(280px, 380px) 1fr', gap: 24, alignItems: 'start' },
    panel: { display: 'grid', gap: 12, padding: 20, border: '1px solid #e5e8ef', borderRadius: 12, background: '#fafbfd' },
    label: { display: 'grid', gap: 6, fontSize: 13 },
    input: { padding: '8px 10px', border: '1px solid #cfd6e3', borderRadius: 8, fontSize: 14 },
    ayuda: { fontSize: 12, color: '#777', margin: 0 },

    // Galería: pestañas por categoría y cuadrícula de miniaturas iguales
    tabs: { display: 'flex', flexWrap: 'wrap', gap: 6 },
    tab: { padding: '4px 10px', borderWidth: 1, borderStyle: 'solid', borderColor: '#cfd6e3', borderRadius: 999, background: '#fff', color: '#1f2a44', fontSize: 12, cursor: 'pointer' },
    tabActiva: { borderColor: '#2a7fc1', background: '#2a7fc1', color: '#fff' },
    galeria: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(60px, 1fr))', gap: 8, maxHeight: 280, overflowY: 'auto', padding: 2 },
    gifBtn: { height: 64, minWidth: 0, overflow: 'hidden', padding: 6, borderWidth: 2, borderStyle: 'solid', borderColor: '#e5e8ef', borderRadius: 8, background: '#fff', cursor: 'grab', display: 'grid', placeItems: 'center' },
    gifThumb: { width: '100%', height: '100%', minHeight: 0, objectFit: 'contain', imageRendering: 'pixelated' },
    gifSubir: { fontSize: 11, color: '#2a7fc1', borderStyle: 'dashed', cursor: 'pointer', lineHeight: 1.2 },

    // GIFs colocados: una fila compacta por zona
    zonaFila: { display: 'grid', gridTemplateColumns: '110px 1fr', gap: 10, alignItems: 'center', padding: '8px 10px', border: '1px solid #e5e8ef', borderRadius: 8, background: '#fff' },
    zonaNombre: { fontSize: 12, fontWeight: 600, color: '#1f2a44' },
    zonaDetalle: { display: 'grid', gap: 6, minWidth: 0 },
    chips: { display: 'flex', flexWrap: 'wrap', gap: 6, minHeight: 36, alignItems: 'center' },
    chipVacio: { fontSize: 12, color: '#999' },
    chip: { position: 'relative', width: 36, height: 36, padding: 2, borderWidth: 2, borderStyle: 'solid', borderColor: '#e5e8ef', borderRadius: 6, background: '#fff', cursor: 'pointer', display: 'grid', placeItems: 'center' },
    chipActivo: { borderColor: '#2a7fc1' },
    chipQuitar: { position: 'absolute', top: -7, right: -7, width: 16, height: 16, padding: 0, border: 0, borderRadius: '50%', background: '#b54848', color: '#fff', fontSize: 11, lineHeight: '16px', cursor: 'pointer' },
    // Texto mientras se arrastra un GIF de la firma
    ayudaQuitar: { fontSize: 12, color: '#b54848', fontWeight: 600, margin: 0 },
    zonaTamano: { display: 'flex', gap: 8, alignItems: 'center', fontSize: 12, color: '#777' },
    preview: { padding: 24, background: '#fff', border: '1px solid #e5e8ef', borderRadius: 8, overflowX: 'auto' },
    acciones: { display: 'flex', gap: 8, flexWrap: 'wrap' },
    btnPrimario: { padding: '10px 16px', border: 0, borderRadius: 8, background: '#2a7fc1', color: '#fff', fontWeight: 600, cursor: 'pointer' },
    btnSecundario: { padding: '10px 16px', border: '1px solid #2a7fc1', borderRadius: 8, background: '#fff', color: '#2a7fc1', fontWeight: 600, cursor: 'pointer' },
    mensaje: { fontSize: 13, color: '#2a7fc1', margin: 0 },
};