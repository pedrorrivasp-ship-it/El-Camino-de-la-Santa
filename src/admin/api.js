const KEY = 'ecls-admin-password';

export const getPassword = () => sessionStorage.getItem(KEY) ?? '';
export const setPassword = (value) => sessionStorage.setItem(KEY, value);
export const clearPassword = () => sessionStorage.removeItem(KEY);

async function request(url, { method = 'GET', body } = {}) {
  let res;
  try {
    res = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        'x-admin-password': getPassword(),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new Error('No se pudo contactar al servidor. ¿Está corriendo "npm run dev"?');
  }

  /* Un sitio estático con fallback de SPA responde 200 con el index.html a
     cualquier ruta, /api incluida. Sin este control el panel leería esa
     respuesta como un objeto vacío y daría el login por bueno. */
  const isJson = res.headers.get('content-type')?.includes('application/json');
  const payload = isJson ? await res.json().catch(() => ({})) : null;

  if (!res.ok) {
    const err = new Error(payload?.error ?? `Error ${res.status}`);
    err.status = res.status;
    throw err;
  }
  if (!isJson) {
    throw new Error(
      'El servidor respondió algo que no es JSON. La API no está publicada: ' +
      'en un despliegue estático el panel no puede iniciar sesión ni guardar.',
    );
  }
  return payload;
}

export const login = (password) =>
  request('/api/login', { method: 'POST', body: { password } });

export const saveData = (data) =>
  request('/api/data', { method: 'PUT', body: data });

export const listImages = () => request('/api/images');

export const uploadImage = (dataUrl, name) =>
  request('/api/upload', { method: 'POST', body: { dataUrl, name } });

export const readFileAsDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('No se pudo leer el archivo.'));
    reader.readAsDataURL(file);
  });

export const newId = (prefix) =>
  `${prefix}-${(crypto.randomUUID?.() ?? Math.random().toString(36).slice(2)).slice(0, 8)}`;
