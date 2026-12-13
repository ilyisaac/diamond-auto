// Runs before every build and explains mistakes in cars.js in plain words.
import { existsSync } from 'node:fs';
const { cars } = await import('../src/data/cars.js').catch((e) => {
  console.error('\ncars.js has a typing mistake (often a missing comma or quote):\n', e.message);
  process.exit(1);
});

const errors = [], warnings = [], ids = new Set();
cars.forEach((c, i) => {
  const who = `${c.id || `car number ${i + 1}`} (${c.make} ${c.model})`;
  for (const k of ['id', 'make', 'model', 'transmission', 'fuel', 'engine', 'description'])
    if (!c[k]) errors.push(`${who}: "${k}" is missing`);
  for (const k of ['year', 'price', 'mileage'])
    if (typeof c[k] !== 'number') errors.push(`${who}: "${k}" must be a plain number without quotes`);
  if (ids.has(c.id)) errors.push(`${who}: this id is used twice`);
  ids.add(c.id);
  if (!['available', 'reserved', 'sold', 'unavailable'].includes(c.status))
    errors.push(`${who}: status must be available, reserved, sold or unavailable`);
  if (!Array.isArray(c.images)) errors.push(`${who}: images must be a list in [ ]`);
  else {
    if (!c.images.length) warnings.push(`${who}: no photos yet`);
    c.images.filter((p) => !existsSync(`public${p}`)).forEach((p) => warnings.push(`${who}: photo not found: public${p}`));
  }
});
warnings.forEach((w) => console.warn('Note:', w));
if (errors.length) { console.error('\nPlease fix:\n' + errors.join('\n')); process.exit(1); }
console.log(`cars.js is OK: ${cars.length} cars.`);
