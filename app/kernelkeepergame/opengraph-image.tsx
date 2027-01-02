import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const alt = "The Kernel Keeper — It's Me Games";
export const size = { width: 1200, height: 630 };
export const contentType = 'image/jpeg';

// Imagen para compartir: el logo y el Keeper. Sin texto por idioma más allá
// del nombre del juego, así sirve igual para español, inglés y portugués.
export default async function OpengraphImage() {
  const image = await readFile(join(process.cwd(), 'public/kernelkeeper/og.jpg'));
  return new Response(new Uint8Array(image), { headers: { 'Content-Type': contentType } });
}
