// Sube un GIF a Vercel Blob y devuelve su URL pública.
// Requiere: npm i @vercel/blob  y la variable BLOB_READ_WRITE_TOKEN
// (se crea sola al conectar un Blob Store en el proyecto de Vercel).

import { put } from '@vercel/blob';
import { NextResponse } from 'next/server';
import { MAX_BYTES } from '../../components/limites';

export async function POST(req: Request) {
  const form = await req.formData();
  const file = form.get('file');

  if (!(file instanceof File)) {
    return NextResponse.json({ error: 'Falta el archivo' }, { status: 400 });
  }
  if (file.type !== 'image/gif') {
    return NextResponse.json({ error: 'Solo se aceptan archivos .gif' }, { status: 415 });
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json({ error: 'El GIF debe pesar menos de 1 MB' }, { status: 413 });
  }

  const nombreSeguro = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const blob = await put(`firmas/${nombreSeguro}`, file, {
    access: 'public',
    addRandomSuffix: true, // evita sobrescribir GIFs que ya están en firmas enviadas
    contentType: 'image/gif',
  });

  return NextResponse.json({ url: blob.url });
}
