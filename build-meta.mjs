import { readdir, readFile, writeFile } from 'node:fs/promises';

const deploymentUrl = process.env.SITE_URL || process.env.CF_PAGES_URL;
if (!deploymentUrl) {
  throw new Error('Définissez SITE_URL ou lancez cette commande dans Cloudflare Pages.');
}

const { origin, protocol } = new URL(deploymentUrl);
if (protocol !== 'https:' && protocol !== 'http:') {
  throw new Error('Utilisez une URL HTTP ou HTTPS.');
}

const imageUrl = new URL('/soleane-partage.jpg', origin).href;
const pages = (await readdir('.')).filter((file) => file.endsWith('.html'));
const imageMeta = /(<meta property="og:image" content=")[^"]*(")/;
for (const page of pages) {
  const html = await readFile(page, 'utf8');
  if (!imageMeta.test(html)) {
    throw new Error(`Balise og:image manquante dans ${page}`);
  }
  await writeFile(page, html.replace(imageMeta, (_, start, end) => start + imageUrl + end));
}
