// Facebook and WhatsApp do not run JavaScript, so after building we create
// one small HTML page per car with its own title, price and photo.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { config } from '../src/data/config.js';
import { carName, slugOf, money, km, HIDDEN } from '../src/data/helpers.js';

const cars = JSON.parse(readFileSync('src/data/cars.json', 'utf8'));
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = config.siteUrl.replace(/\/$/, '') || (vercel ? `https://${vercel}` : '');
const template = readFileSync('dist/index.html', 'utf8');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function page(path, title, description, image) {
  const full = esc(`${title} | ${config.businessName}`);
  const meta = (html, attr, value) =>
    html.replace(new RegExp(`(<meta ${attr} content=")[^"]*(")`), (_, a, b) => a + esc(value) + b);
  let html = template.replace(/<title>.*?<\/title>/, () => `<title>${full}</title>`);
  html = meta(html, 'name="description"', description);
  html = meta(html, 'property="og:title"', `${title} | ${config.businessName}`);
  html = meta(html, 'property="og:description"', description);
  html = meta(html, 'property="og:image"', site + encodeURI(image));
  html = meta(html, 'property="og:url"', site + path);
  mkdirSync(`dist${path}`, { recursive: true });
  writeFileSync(`dist${path}/index.html`, html);
}

for (const c of cars) {
  const sold = HIDDEN.includes(c.status);
  const image = c.images[0] && existsSync(`public${c.images[0]}`) ? c.images[0] : '/share.jpg';
  page(`/vehicles/${slugOf(c)}`, `${sold ? 'No longer available: ' : ''}${c.year} ${carName(c)} for ${money(c.price)}`,
    [km(c.mileage), c.transmission, c.fuel, c.engine].filter(Boolean).join(', ') + '. Enquire on WhatsApp.', image);
}
page('/cars-for-sale', 'Cars for sale', 'Used cars for sale in Namibia.', '/share.jpg');
page('/contact', 'Contact us', 'Contact us by WhatsApp or phone.', '/share.jpg');

// Make the homepage preview image absolute too
writeFileSync('dist/index.html', template.replace('content="/share.jpg"', `content="${site}/share.jpg"`).replace('property="og:url" content="/"', `property="og:url" content="${site}/"`));
console.log(`Share previews created for ${cars.length} cars.`);
if (!site) console.warn('Note: set siteUrl in src/data/config.js so previews show photos.');
