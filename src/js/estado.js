export let perfil = null;
export let carrito = {
  articulos: 0,
  total: 0,
  comidas: [],
};

export let pedidos = []

export function setPerfil(nuevoPerfil) {
  perfil = nuevoPerfil;
}

export function actualizarPerfil(cambios) {
  perfil = { ...(perfil ?? {}), ...cambios };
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

export let usuarios = []