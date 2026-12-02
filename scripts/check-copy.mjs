// Revisa que ningún texto editable use vocabulario prohibido por la guía de marca.
// Uso: npm run check
import fs from 'node:fs';
import path from 'node:path';

const PROHIBIDAS = [
  'detox', 'milagro', 'reto extremo', 'resultado garantizado', 'resultados garantizados', 'garantizad',
  'bajar rápido', 'baja rápido', 'quemar grasa', 'quema grasa', 'alimento prohibido', 'alimentos prohibidos',
  'sin esfuerzo', 'secreto', 'hack', 'transformación inmediata', 'cuerpo perfecto', 'dieta estricta',
  'castigo', 'culpa', 'comer limpio', 'comida limpia', 'comer sucio', 'comida sucia', 'tóxico', 'tóxica',
  'compensar', 'antes y después',
];
const dirs = ['src/data', 'src/components', 'src/pages', 'src/config'];
const files = dirs.flatMap((d) => fs.readdirSync(d, { recursive: true }).map((f) => path.join(d, String(f))))
  .filter((f) => /\.(json|astro|ts|md|mdx)$/.test(f));

let hits = 0;
for (const file of files) {
  fs.readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
    const l = line.toLowerCase();
    for (const w of PROHIBIDAS) {
      // "culpa" no debe marcar "disculpa"
      const re = new RegExp(`(^|[^a-záéíóúñ])${w}`, 'i');
      if (re.test(l)) { console.log(`✗ ${file}:${i + 1} → "${w}"`); hits++; }
    }
  });
}
console.log(hits ? `\n${hits} coincidencia(s) con vocabulario prohibido.` : '✓ Sin vocabulario prohibido.');
process.exit(hits ? 1 : 0);
