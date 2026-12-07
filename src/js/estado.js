import { crearOrden, crearProducto, crearUsuario } from './factory.js';
import {
  apiActualizarComida,
  apiCrearComida,
  apiCrearPedido,
  apiEliminarComida,
  apiListarCategorias,
  apiListarComidas,
  apiListarPedidos,
  apiLogout,
  apiObtenerEstadisticas,
  apiObtenerSesion,
} from './api.js';

export const IMAGEN_POR_CATEGORIA = {
  Pizza: 'src/assets/img/categoriaPizza.jpg',
  Hamburguesa: 'src/assets/img/categoriaHamburguesa.jpg',
  Sushi: 'src/assets/img/categoriaSushi.jpg',
  Papas: 'src/assets/img/categoriaPapas.jpg',
  Boneless: 'src/assets/img/categoriaBoneless.jpg',
  Alitas: 'src/assets/img/categoriaAlitas.jpg',
};

export let perfil = null;
export let carrito = {
  articulos: 0,
  total: 0,
  comidas: [],
};

export let pedidos = [];
export let usuarios = [];
export let comidas = [];
export let categoriasCatalogo = [];

function normalizarImagen(imagen, categoria) {
  const ruta = typeof imagen === 'string' ? imagen.trim() : '';
  if (!ruta) {
    return IMAGEN_POR_CATEGORIA[categoria] ?? 'src/assets/img/categoriaPizza.jpg';
  }
  return ruta.startsWith('/src/') ? ruta.slice(1) : ruta;
}

function mapearComidaApi(item) {
  const categoria = item.categoria ?? 'Pizza';
  return crearProducto(
    Number(item.id),
    item.nombre,
    categoria,
    Number(item.precio),
    item.descripcion,
    Number(item.stock),
    normalizarImagen(item.imagen, categoria)
  );
}

function mapearOrdenApi(orden) {
  return crearOrden(
    Number(orden.id),
    Number(orden.idUsuario),
    orden.fecha,
    orden.estado ?? 'Pendiente',
    Number(orden.total),
    Array.isArray(orden.detalles) ? orden.detalles : []
  );
}

export function aplicarUsuarioDesdeApi(usuario) {
  if (!usuario) {
    perfil = null;
    pedidos.length = 0;
    return null;
  }

  perfil = crearUsuario(
    usuario.nombre,
    usuario.correo,
    usuario.fechaNacimiento,
    usuario.telefono ?? '',
    '',
    usuario.rol ?? 'user',
    usuario.id
  );
  return perfil;
}

export async function recargarComidas() {
  const res = await apiListarComidas();
  comidas.length = 0;
  (res.comidas ?? []).forEach((item) => {
    comidas.push(mapearComidaApi(item));
  });
  return comidas;
}

export async function recargarCategorias() {
  const res = await apiListarCategorias();
  categoriasCatalogo.length = 0;
  (res.categorias ?? []).forEach((cat) => {
    categoriasCatalogo.push({
      id: Number(cat.id),
      nombre: cat.nombre,
      descripcion: cat.descripcion,
      imagen: normalizarImagen(cat.imagen, cat.nombre),
      disponibles: Number(cat.disponibles ?? 0),
    });
  });
  return categoriasCatalogo;
}

export async function recargarPedidos() {
  if (!perfil) {
    pedidos.length = 0;
    return pedidos;
  }
  const res = await apiListarPedidos();
  pedidos.length = 0;
  (res.pedidos ?? []).forEach((orden) => {
    pedidos.push(mapearOrdenApi(orden));
  });
  return pedidos;
}

export async function cargarEstadoInicial() {
  try {
    const [resSesion] = await Promise.all([
      apiObtenerSesion(),
      recargarCategorias(),
      recargarComidas(),
    ]);
    aplicarUsuarioDesdeApi(resSesion.usuario ?? null);
    if (perfil) {
      await recargarPedidos();
    }
  } catch {
    // si falla la carga inicial, el sitio sigue respondiendo con estado vacio
  }
}

export function setPerfil(nuevoPerfil) {
  perfil = nuevoPerfil;
}

export function actualizarPerfil(cambios) {
  if (!perfil) return;
  if (cambios.nombre !== undefined) perfil.setNombre?.(cambios.nombre);
  if (cambios.correo !== undefined) perfil.setCorreo?.(cambios.correo);
  if (cambios.fechaNacimiento !== undefined) perfil.setFechaNacimiento?.(cambios.fechaNacimiento);
  if (cambios.telefono !== undefined) perfil.setTelefono?.(cambios.telefono);
}

export async function cerrarSesion() {
  try {
    await apiLogout();
  } catch {
    // limpia estado local aunque la sesion ya haya caducado
  }
  perfil = null;
  pedidos.length = 0;
  limpiarCarrito();
}

export function obtenerRolActivo() {
  return typeof perfil?.getRol === 'function' ? perfil.getRol() : null;
}

export function esAdmin() {
  return obtenerRolActivo() === 'admin';
}

export async function agregarComidaCatalogo({
  nombre,
  descripcion,
  precio,
  categoria,
  stock,
  imagen,
}) {
  const res = await apiCrearComida({
    nombre: nombre.trim(),
    descripcion: descripcion.trim(),
    precio: Number(precio),
    categoria,
    stock: Math.max(0, Math.trunc(Number(stock))),
    imagen: normalizarImagen(imagen, categoria),
  });
  await Promise.all([recargarComidas(), recargarCategorias()]);
  return mapearComidaApi(res.comida);
}

export function buscarComidaPorNombre(nombre) {
  const objetivo = String(nombre ?? '')
    .trim()
    .toLowerCase();
  return comidas.find((item) => item.getNombre().trim().toLowerCase() === objetivo) ?? null;
}

export async function actualizarComidaCatalogo(
  id,
  { nombre, descripcion, precio, categoria, stock, imagen }
) {
  await apiActualizarComida(Number(id), {
    nombre: nombre.trim(),
    descripcion: descripcion.trim(),
    precio: Number(precio),
    categoria,
    stock: Math.max(0, Math.trunc(Number(stock))),
    imagen: normalizarImagen(imagen, categoria),
  });
  await Promise.all([recargarComidas(), recargarCategorias()]);
  return true;
}

export async function obtenerEstadisticas() {
  const res = await apiObtenerEstadisticas();
  return {
    estadisticas: res.estadisticas,
    bitacora: res.bitacora ?? [],
  };
}

export async function confirmarPedidoActual() {
  if (!perfil) {
    return {
      ok: false,
      codigo: 'sin-sesion',
      mensaje: 'Debes crear una cuenta o iniciar sesión.',
    };
  }

  if (!carrito.comidas.length || carrito.articulos <= 0) {
    return { ok: false, codigo: 'carrito-vacio', mensaje: 'Tu pedido está vacío.' };
  }

  for (const item of carrito.comidas) {
    const producto = buscarComidaPorNombre(item.nombre);
    if (producto && producto.getStock() < item.cantidad) {
      return {
        ok: false,
        codigo: 'sin-stock',
        mensaje: `Stock insuficiente para ${item.nombre} (disponibles: ${producto.getStock()}).`,
      };
    }
  }

  const itemsPayload = carrito.comidas.map((item) => {
    const producto = buscarComidaPorNombre(item.nombre);
    return {
      idComida: producto ? Number(producto.getId()) : 0,
      nombre: item.nombre,
      cantidad: Number(item.cantidad),
    };
  });

  try {
    const res = await apiCrearPedido(itemsPayload);
    const orden = mapearOrdenApi(res.orden);
    pedidos.unshift(orden);
    limpiarCarrito();
    await recargarComidas();
    return { ok: true, orden };
  } catch (err) {
    return {
      ok: false,
      codigo: err.status === 401 ? 'sin-sesion' : 'error-pedido',
      mensaje: err.message || 'No se pudo confirmar tu pedido.',
    };
  }
}

export function agregarComida(comida) {
  carrito.comidas.push(comida);
  carrito.articulos = carrito.comidas.length;
  carrito.total = carrito.comidas.reduce((acc, item) => acc + (item.precio ?? 0), 0);
}

export function limpiarCarrito() {
  carrito.articulos = 0;
  carrito.total = 0;
  carrito.comidas = [];
}

export async function eliminarComidaCatalogo(id) {
  await apiEliminarComida(Number(id));
  await Promise.all([recargarComidas(), recargarCategorias()]);
  return true;
}
