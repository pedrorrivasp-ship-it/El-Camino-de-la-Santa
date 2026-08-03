import express from 'express';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');
const DATA_FILE = path.join(__dirname, 'data.json');
const BACKUP_DIR = path.join(__dirname, 'backups');
const DIST_DIR = path.join(ROOT, 'dist');

/* Las imágenes subidas van a public/, junto al resto del arte del proyecto:
   es lo que Vite publica en la raíz y lo que queda versionado en git, así que
   sobreviven a un clon o a un despliegue. */
const PUBLIC_DIR = path.join(ROOT, 'public');

/* Destino anterior de las subidas. Se sigue sirviendo para que las rutas
   /uploads/... guardadas en copias de seguridad viejas no queden rotas. */
const LEGACY_UPLOADS_DIR = path.join(__dirname, 'uploads');

/* Minimal .env reader so no extra dependency is needed. */
function loadEnv() {
  const envFile = path.join(ROOT, '.env');
  if (!fs.existsSync(envFile)) return;
  for (const rawLine of fs.readFileSync(envFile, 'utf8').split('\n')) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    const value = line.slice(eq + 1).trim().replace(/^["']|["']$/g, '');
    if (!(key in process.env)) process.env[key] = value;
  }
}
loadEnv();

const PORT = Number(process.env.PORT) || 3001;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'camino1225';
const MAX_UPLOAD_MB = 12;

fs.mkdirSync(PUBLIC_DIR, { recursive: true });
fs.mkdirSync(BACKUP_DIR, { recursive: true });

const app = express();
app.use(express.json({ limit: `${MAX_UPLOAD_MB + 6}mb` }));

/* ---------------------------------------------------------------- helpers */

const requireAuth = (req, res, next) => {
  const sent = req.get('x-admin-password');
  if (sent !== ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'Contraseña incorrecta.' });
  }
  next();
};

async function readData() {
  return JSON.parse(await fsp.readFile(DATA_FILE, 'utf8'));
}

/* Write to a temp file then rename, so an interrupted save can never
   leave data.json truncated. Keeps the last 20 snapshots as backups. */
async function writeData(data) {
  const serialized = JSON.stringify(data, null, 2);
  const tmp = `${DATA_FILE}.tmp`;
  await fsp.writeFile(tmp, serialized, 'utf8');
  await fsp.rename(tmp, DATA_FILE);

  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  await fsp.writeFile(path.join(BACKUP_DIR, `data-${stamp}.json`), serialized, 'utf8');
  const backups = (await fsp.readdir(BACKUP_DIR)).filter(f => f.endsWith('.json')).sort();
  for (const old of backups.slice(0, -20)) {
    await fsp.unlink(path.join(BACKUP_DIR, old)).catch(() => {});
  }
}

const EXT_BY_MIME = {
  'image/png': '.png',
  'image/jpeg': '.jpg',
  'image/webp': '.webp',
  'image/gif': '.gif',
  'image/svg+xml': '.svg',
  'image/avif': '.avif',
};

function slugify(name) {
  return name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48) || 'imagen';
}

/* Conserva el nombre limpio del archivo y solo numera cuando ya existe otro
   con ese nombre, para no pisar arte que ya está en uso. */
function uniqueFilename(base, ext) {
  let name = `${base}${ext}`;
  for (let n = 2; fs.existsSync(path.join(PUBLIC_DIR, name)); n++) {
    name = `${base}-${n}${ext}`;
  }
  return name;
}

/* ------------------------------------------------------------------ routes */

app.get('/api/data', async (_req, res) => {
  try {
    res.json(await readData());
  } catch (err) {
    console.error('[api] no se pudo leer data.json:', err.message);
    res.status(500).json({ error: 'No se pudo leer la información.' });
  }
});

app.post('/api/login', (req, res) => {
  if (req.body?.password !== ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'Contraseña incorrecta.' });
  }
  res.json({ ok: true });
});

app.put('/api/data', requireAuth, async (req, res) => {
  const incoming = req.body;
  if (!incoming || typeof incoming !== 'object' || Array.isArray(incoming)) {
    return res.status(400).json({ error: 'Formato de datos inválido.' });
  }
  if (!Array.isArray(incoming.factions) || !Array.isArray(incoming.missions)) {
    return res.status(400).json({ error: 'Faltan las listas de facciones o misiones.' });
  }
  if (!Array.isArray(incoming.objectives)) {
    incoming.objectives = [];
  }
  try {
    await writeData(incoming);
    res.json({ ok: true, savedAt: new Date().toISOString() });
  } catch (err) {
    console.error('[api] no se pudo guardar:', err.message);
    res.status(500).json({ error: 'No se pudo guardar la información.' });
  }
});

app.post('/api/upload', requireAuth, async (req, res) => {
  const { dataUrl, name } = req.body ?? {};
  if (typeof dataUrl !== 'string') {
    return res.status(400).json({ error: 'No se recibió ninguna imagen.' });
  }

  const match = /^data:([^;,]+);base64,(.+)$/s.exec(dataUrl);
  if (!match) {
    return res.status(400).json({ error: 'La imagen no tiene un formato válido.' });
  }

  const [, mime, base64] = match;
  const ext = EXT_BY_MIME[mime];
  if (!ext) {
    return res.status(415).json({
      error: `Formato no admitido (${mime}). Usá PNG, JPG, WEBP, GIF, AVIF o SVG.`,
    });
  }

  const buffer = Buffer.from(base64, 'base64');
  if (buffer.byteLength > MAX_UPLOAD_MB * 1024 * 1024) {
    return res.status(413).json({ error: `La imagen supera los ${MAX_UPLOAD_MB} MB.` });
  }

  const base = slugify(String(name ?? 'imagen').replace(/\.[^.]+$/, ''));
  const filename = uniqueFilename(base, ext);
  try {
    await fsp.writeFile(path.join(PUBLIC_DIR, filename), buffer);
    res.json({ path: `/${filename}` });
  } catch (err) {
    console.error('[api] no se pudo guardar la imagen:', err.message);
    res.status(500).json({ error: 'No se pudo guardar la imagen.' });
  }
});

/* Todo el arte del proyecto —subido o incluido— vive en public/, así que el
   selector lo lista de ahí. Se suman las subidas viejas que sigan en
   server/uploads/ para que nada quede fuera de alcance. */
app.get('/api/images', requireAuth, async (_req, res) => {
  const isImage = f => /\.(png|jpe?g|webp|gif|avif|svg)$/i.test(f);
  try {
    const [bundled, legacy] = await Promise.all([
      fsp.readdir(PUBLIC_DIR).catch(() => []),
      fsp.readdir(LEGACY_UPLOADS_DIR).catch(() => []),
    ]);
    res.json({
      images: [
        ...bundled.filter(isImage).sort().map(f => `/${f}`),
        ...legacy.filter(isImage).sort().map(f => `/uploads/${f}`),
      ],
    });
  } catch (err) {
    console.error('[api] no se pudo listar imágenes:', err.message);
    res.status(500).json({ error: 'No se pudo listar las imágenes.' });
  }
});

app.use('/uploads', express.static(LEGACY_UPLOADS_DIR, { maxAge: '1h' }));

/* In production this same process serves the built site, so `npm start`
   is all that is needed. In dev, Vite serves the site and proxies here. */
if (fs.existsSync(DIST_DIR)) {
  /* public/ va primero: dist/ tiene una copia del arte congelada en el último
     build, así que sin esto una imagen recién subida no se vería hasta
     reconstruir el sitio. */
  app.use(express.static(PUBLIC_DIR));
  app.use(express.static(DIST_DIR));
  app.get('*', (_req, res) => res.sendFile(path.join(DIST_DIR, 'index.html')));
}

app.listen(PORT, () => {
  console.log(`  ➜  API:      http://localhost:${PORT}/api/data`);
  console.log(`  ➜  Admin:    http://localhost:5173/admin`);
  if (ADMIN_PASSWORD === 'camino1225') {
    console.log('  ⚠  Usando la contraseña por defecto. Cambiala en .env (ADMIN_PASSWORD).');
  }
});
