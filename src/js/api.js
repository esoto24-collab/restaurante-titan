const API_BASE = 'api/index.php';

async function peticionApi(recurso, accion = '', { metodo = 'GET', body = null } = {}) {
  const params = new URLSearchParams({ recurso });
  if (accion) {
    params.set('accion', accion);
  }

  const opciones = {
    method: metodo,
    credentials: 'same-origin',
    headers: {},
  };

  if (body !== null) {
    opciones.headers['Content-Type'] = 'application/json';
    opciones.body = JSON.stringify(body);
  }

  const respuesta = await fetch(`${API_BASE}?${params.toString()}`, opciones);
  let datos = {};
  try {
    datos = await respuesta.json();
  } catch {
    datos = {};
  }

  if (!respuesta.ok || datos.ok === false) {
    const error = new Error(datos.mensaje || 'Error al comunicar con el servidor.');
    error.status = respuesta.status;
    throw error;
  }

  return datos;
}

export function apiObtenerSesion() {
  return peticionApi('auth', 'sesion');
}

export function apiRegistro(datos) {
  return peticionApi('auth', 'registro', { metodo: 'POST', body: datos });
}

export function apiLogin(datos) {
  return peticionApi('auth', 'login', { metodo: 'POST', body: datos });
}

export function apiLogout() {
  return peticionApi('auth', 'logout', { metodo: 'POST', body: {} });
}

export function apiEditarPerfil(datos) {
  return peticionApi('auth', 'editar', { metodo: 'PUT', body: datos });
}

export function apiEliminarPerfil() {
  return peticionApi('auth', 'eliminar', { metodo: 'DELETE', body: {} });
}

export function apiListarCategorias() {
  return peticionApi('categorias');
}

export function apiListarComidas() {
  return peticionApi('comidas');
}

export function apiCrearComida(datos) {
  return peticionApi('comidas', 'crear', { metodo: 'POST', body: datos });
}

export function apiActualizarComida(id, datos) {
  return peticionApi('comidas', 'actualizar', { metodo: 'PUT', body: { id, ...datos } });
}

export function apiEliminarComida(id) {
  return peticionApi('comidas', 'eliminar', { metodo: 'DELETE', body: { id } });
}

export function apiListarPedidos() {
  return peticionApi('pedidos');
}

export function apiCrearPedido(items) {
  return peticionApi('pedidos', 'crear', { metodo: 'POST', body: { items } });
}

export function apiObtenerEstadisticas() {
  return peticionApi('estadisticas');
}

export function apiProbarDdl() {
  return peticionApi('estadisticas', 'probar-ddl', { metodo: 'POST', body: {} });
}