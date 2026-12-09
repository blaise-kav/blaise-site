import { readFileSync } from 'node:fs';
// Inline an image from /public as a data URI, so each built page is one self-contained file.
export const inline = (file: string) => `data:image/webp;base64,${readFileSync(`./public/${file}`).toString('base64')}`;
