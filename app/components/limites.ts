// Límites compartidos entre el navegador (page.tsx) y la API (api/upload).
// Vive fuera de route.ts porque un archivo de ruta solo puede exportar
// sus manejadores, y porque importarlo desde el cliente arrastraría
// código de servidor (@vercel/blob) al navegador.

export const MAX_BYTES = 1_000_000; // 1 MB
