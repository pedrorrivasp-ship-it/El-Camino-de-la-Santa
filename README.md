# El Camino de la Santa

Registro histórico para la campaña de rol *El Camino de la Santa*: mapa, lore,
facciones con sus personajes y misiones activas. Incluye un panel de
administración para editar todo el contenido sin tocar código.

Hecho con React 19 + Vite, y un servidor Express mínimo que guarda el contenido
en un archivo JSON y las imágenes en disco.

## Levantar el proyecto

```bash
npm install
npm run dev
```

- Página pública → http://localhost:5173/
- Panel de administración → http://localhost:5173/admin

`npm run dev` levanta dos procesos a la vez: la web (Vite, puerto 5173) y la API
(Express, puerto 3001). Vite redirige `/api` y `/uploads` a la API, así que
siempre se navega por el 5173.

### Contraseña del panel

Por defecto es `camino1225`. Para cambiarla, copiá `.env.example` como `.env` y
editala:

```bash
cp .env.example .env
```

```
ADMIN_PASSWORD=tu-clave-secreta
PORT=3001
```

El archivo `.env` no se sube a git. Hay que reiniciar `npm run dev` después de
cambiarlo.

## Comandos

| Comando | Qué hace |
|---|---|
| `npm run dev` | Web + API juntas, con recarga en caliente |
| `npm run dev:web` | Solo la web (Vite) |
| `npm run dev:api` | Solo la API (Express) |
| `npm run build` | Compila la web a `dist/` |
| `npm start` | Sirve `dist/` y la API desde un solo proceso (producción) |
| `npm run lint` | oxlint |

## El panel de administración

En `/admin`, tras ingresar la contraseña, hay cuatro secciones:

- **General** — título de la campaña e **imagen del mapa**.
- **Lore** — título y párrafos. La primera letra del primer párrafo se dibuja
  como capitular. Los párrafos se agregan, borran y reordenan.
- **Facciones** — cita, descripción y emblema opcional de cada facción, más sus
  **personajes** (nombre, rol, retrato y descripción). Todo se crea, edita,
  reordena y elimina.
- **Misiones** — todos los campos de cada misión, incluido el color de la
  etiqueta de facción y una imagen opcional. La numeración (#1, #2…) sale del
  orden de la lista. Abajo se edita la nota del cronista.

Los cambios se acumulan hasta que apretás **Guardar cambios**; el indicador de
la barra superior avisa si hay cambios sin guardar, y el navegador pregunta
antes de cerrar la pestaña si los hay. **Descartar** vuelve a lo último guardado.

### Imágenes

Cada campo de imagen permite subir un archivo nuevo, elegir una de las que ya
están en el proyecto, escribir una ruta a mano o quitarla. Se aceptan PNG, JPG,
WEBP, GIF, AVIF y SVG de hasta 12 MB.

Todas las imágenes —las que vienen con el proyecto y las que subís desde el
panel— viven en `public/` y se sirven desde la raíz (`/matilde.png`). Se
guardan con el nombre limpio del archivo, y solo se numera (`-2`, `-3`) si ya
existe otra con ese nombre, así nunca se pisa arte en uso.

Como están en `public/`, quedan versionadas en git: **acordate de commitear las
imágenes nuevas**, o desaparecerán al clonar el repo o al desplegar.

## Dónde vive el contenido

Todo el contenido está en **`server/data.json`**: título, mapa, lore, facciones,
personajes y misiones. Se puede editar a mano con cuidado, pero lo normal es
usar el panel.

Cada vez que se guarda, el servidor escribe primero un archivo temporal y recién
después reemplaza el original, así una interrupción no puede dejar el archivo a
medias. Además deja una copia con fecha en `server/backups/` (conserva las
últimas 20).

Ese mismo `data.json` viaja dentro del bundle como contenido de respaldo: si la
API no responde, la página igual se ve con el último contenido compilado en
lugar de quedar vacía.

## Estructura

```
server/
  index.js        API: leer y guardar contenido, subir imágenes, login
  data.json       todo el contenido de la campaña
  backups/        copias automáticas de data.json
  uploads/        destino anterior de las subidas (solo compatibilidad)
src/
  App.jsx         página pública; deriva a /admin
  useData.js      contexto de contenido
  DataContext.jsx carga el contenido desde la API
  components/     página pública (lore, facciones, misiones, pestañas)
  admin/          panel de administración
public/           todas las imágenes del sitio
```

## Publicar

```bash
npm run build
npm start
```

`npm start` levanta un solo proceso que sirve la web compilada, la API y las
imágenes subidas. Necesita quedar corriendo en el servidor: el sitio ya no es
puramente estático, porque el contenido y las imágenes se leen y escriben en
disco.

### Publicar solo la página pública (hosting estático)

El sitio compilado en `dist/` se puede subir a cualquier hosting estático
—Wasmer Edge, Netlify, Vercel, GitHub Pages— sin configuración especial.

`/admin` es una ruta que resuelve el navegador (`src/App.jsx`), no un archivo.
Para que entrar directo no dé 404, `vite.config.js` emite una copia del index
en `dist/admin/index.html` durante el build. Así funciona en cualquier host,
sin depender de reglas de *rewrite* o *fallback* propias de cada plataforma.

**La API no se despliega así.** El panel carga pero no puede iniciar sesión ni
guardar, porque `/api/*` no existe en un sitio estático. Para editar el
contenido hay que usar el panel en local (`npm run dev`), commitear el
`server/data.json` resultante y volver a desplegar.

> No agregues un `wasmer.toml` que monte `dist`: esa carpeta está en
> `.gitignore`, así que al construir desde el repo no existe y el servidor no
> arranca (error 500). Wasmer detecta el proyecto Vite y lo compila solo.
