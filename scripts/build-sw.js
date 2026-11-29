import { createHash } from 'node:crypto';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readdir, readFile, writeFile } from 'node:fs/promises';

const dist = new URL('../dist/', import.meta.url);
const files = (await readdir(dist, { recursive: true, withFileTypes: true }))
  .filter((entry) => entry.isFile() && !entry.name.endsWith('.md') && entry.name !== 'sw.js')
  .map((entry) => relative(fileURLToPath(dist), join(entry.parentPath, entry.name)))
  .sort();
const template = await readFile(new URL('./sw.template.js', import.meta.url), 'utf8');
const hash = createHash('sha256').update(template);
for (const file of files) hash.update(file).update(await readFile(new URL(file, dist)));
const revision = hash.digest('hex').slice(0, 16);
const worker = template.replace('__BUILD_REVISION__', revision)
  .replace('__PRECACHE_FILES__', JSON.stringify(files.map((file) => `./${file}`), null, 2));
await writeFile(new URL('sw.js', dist), worker);
