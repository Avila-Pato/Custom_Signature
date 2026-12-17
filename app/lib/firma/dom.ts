// Ayudas para encontrar zonas y GIFs dentro del HTML de la vista previa,
// que se marca con data-zona y data-uid (ver plantilla.ts).

export const zonaDesde = (target: EventTarget) =>
  target instanceof Element ? target.closest<HTMLElement>("[data-zona]") : null;

export const stickerDesde = (target: EventTarget) =>
  target instanceof Element ? target.closest<HTMLElement>("[data-uid]") : null;
