import { crearOrden, crearProducto, crearUsuario } from './factory.js';

export const IMAGEN_POR_CATEGORIA = {
  Pizza: '/src/assets/img/categoriaPizza.jpg',
  Hamburguesa: '/src/assets/img/categoriaHamburguesa.jpg',
  Sushi: '/src/assets/img/categoriaSushi.jpg',
  Papas: '/src/assets/img/categoriaPapas.jpg',
  Boneless: '/src/assets/img/categoriaBoneless.jpg',
  Alitas: '/src/assets/img/categoriaAlitas.jpg',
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

const adminInicial = crearUsuario(
  'jesus',
  'jesusivan@mail',
  '2000-01-01',
  '6120000000',
  '1',
  'admin'
);
usuarios.push(adminInicial);

const comidasIniciales = [
  {
    nombre: 'Pizza Coloso de Pepperoni',
    precio: 245.0,
    categoria: 'Pizza',
    stock: 15,
    descripcion:
      'Masa gruesa horneada en piedra, salsa de tomate especiada, doble capa de mozzarella fundida y abundante pepperoni crujiente.',
  },
  {
    nombre: 'Pizza Megalodón Cuatro Quesos',
    precio: 260.0,
    categoria: 'Pizza',
    stock: 12,
    descripcion:
      'Mezcla cremosa de mozzarella, cheddar, parmesano y queso azul sobre base artesanal con toque de ajo rostizado y orégano.',
  },
  {
    nombre: 'Rollo Leviatán Empanizado',
    precio: 165.0,
    categoria: 'Sushi',
    stock: 18,
    descripcion:
      'Rollo crujiente relleno de camarón tempura, queso crema y aguacate, coronado con surimi tampico y salsa de anguila.',
  },
  {
    nombre: 'Rollo Titán Fuego',
    precio: 175.0,
    categoria: 'Sushi',
    stock: 14,
    descripcion:
      'Rollo especial con salmón, pepino y queso crema, cubierto con láminas de atún sellado, chile serrano y aderezo chipotle.',
  },
  {
    nombre: 'Papas Volcán de Queso y Tocino',
    precio: 135.0,
    categoria: 'Papas',
    stock: 20,
    descripcion:
      'Montaña de papas a la francesa doradas y crujientes bañadas en salsa de queso cheddar caliente, trozos de tocino y cebollín.',
  },
  {
    nombre: 'Papas Gajo Bestia',
    precio: 145.0,
    categoria: 'Papas',
    stock: 16,
    descripcion:
      'Papas gajo sazonadas con especias ahumadas, gratinadas con queso y acompañadas de aderezo ranch de la casa.',
  },
  {
    nombre: 'Boneless Titán BBQ Ahumado',
    precio: 170.0,
    categoria: 'Boneless',
    stock: 15,
    descripcion:
      'Jugosos trozos de pechuga empanizados al momento y bañados en salsa BBQ ahumada con un toque dulce y especiado.',
  },
  {
    nombre: 'Boneless Furia Mango Habanero',
    precio: 175.0,
    categoria: 'Boneless',
    stock: 14,
    descripcion:
      'Crujientes boneless cubiertos con glaseado tropical de mango natural y el picor intenso del chile habanero.',
  },
  {
    nombre: 'Alitas Kraken Búfalo Clásico',
    precio: 180.0,
    categoria: 'Alitas',
    stock: 18,
    descripcion:
      'Alitas doradas por fuera y tiernas por dentro, bañadas en salsa búfalo tradicional con mantequilla y servidas con apio y aderezo.',
  },
  {
    nombre: 'Hamburguesa Cíclope Doble Queso',
    precio: 195.0,
    categoria: 'Hamburguesa',
    stock: 15,
    descripcion:
      'Doble carne de res a la parrilla con doble queso americano y cheddar, lechuga fresca, jitomate y salsa secreta de la casa.',
  },
];

comidasIniciales.forEach((item, index) => {
  comidas.push(
    crearProducto(
      index + 1,
      item.nombre,
      item.categoria,
      item.precio,
      item.descripcion,
      item.stock,
      IMAGEN_POR_CATEGORIA[item.categoria] ?? '/src/assets/img/categoriaPizza.jpg'
    )
  );
});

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

export function cerrarSesion() {
  perfil = null;
  limpiarCarrito();
}

export function obtenerRolActivo() {
  return typeof perfil?.getRol === 'function' ? perfil.getRol() : null;
}

export function esAdmin() {
  return obtenerRolActivo() === 'admin';
}

export function agregarComidaCatalogo({ nombre, descripcion, precio, categoria, stock, imagen }) {
  const imagenFinal =
    (typeof imagen === 'string' && imagen.trim()) ||
    IMAGEN_POR_CATEGORIA[categoria] ||
    '/src/assets/img/categoriaPizza.jpg';

  const nuevoProducto = crearProducto(
    Math.max(0, ...comidas.map((c) => Number(c.getId()))) + 1,
    nombre.trim(),
    categoria,
    Number(precio),
    descripcion.trim(),
    Math.max(0, Math.trunc(Number(stock))),
    imagenFinal
  );
  comidas.push(nuevoProducto);
  return nuevoProducto;
}

export function buscarComidaPorNombre(nombre) {
  const objetivo = String(nombre ?? '')
    .trim()
    .toLowerCase();
  return comidas.find((item) => item.getNombre().trim().toLowerCase() === objetivo) ?? null;
}

export function actualizarComidaCatalogo(
  id,
  { nombre, descripcion, precio, categoria, stock, imagen }
) {
  const indice = comidas.findIndex((item) => String(item.getId()) === String(id));
  if (indice === -1) return false;

  const imagenFinal =
    (typeof imagen === 'string' && imagen.trim()) ||
    IMAGEN_POR_CATEGORIA[categoria] ||
    '/src/assets/img/categoriaPizza.jpg';

  comidas[indice] = crearProducto(
    comidas[indice].getId(),
    nombre.trim(),
    categoria,
    Number(precio),
    descripcion.trim(),
    Math.max(0, Math.trunc(Number(stock))),
    imagenFinal
  );

  return true;
}

export function obtenerEstadisticas() {
  const totalComidas = comidas.length;
  const totalPedidos = pedidos.length;
  const totalUsuarios = usuarios.length;
  const totalGanancias = pedidos.reduce((acumulado, orden) => {
    const valor = typeof orden.getTotal === 'function' ? orden.getTotal() : orden.total;
    return acumulado + (Number(valor) || 0);
  }, 0);

  return {
    totalComidas,
    totalPedidos,
    totalUsuarios,
    totalGanancias,
  };
}

export function confirmarPedidoActual() {
  if (!perfil) {
    return { ok: false, codigo: 'sin-sesion', mensaje: 'Debes crear una cuenta o iniciar sesión.' };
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

  const hoy = new Date();
  const anio = hoy.getFullYear();
  const mes = String(hoy.getMonth() + 1).padStart(2, '0');
  const dia = String(hoy.getDate()).padStart(2, '0');
  const fechaFormateada = `${anio}-${mes}-${dia}`;

  const detalles = carrito.comidas.map((item) => ({
    nombre: item.nombre,
    precio: Number(item.precio),
    cantidad: Number(item.cantidad),
    total: Number(item.precio) * Number(item.cantidad),
  }));

  const orden = crearOrden(
    pedidos.length + 1,
    perfil.getId(),
    fechaFormateada,
    'Pendiente',
    Number(carrito.total),
    detalles
  );

  for (const item of carrito.comidas) {
    const producto = buscarComidaPorNombre(item.nombre);
    if (producto) {
      producto.setStock(Math.max(0, producto.getStock() - item.cantidad));
    }
  }

  pedidos.push(orden);
  limpiarCarrito();

  return { ok: true, orden };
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

export function eliminarComidaCatalogo(id) {
  const indice = comidas.findIndex((item) => String(item.getId()) === String(id));
  if (indice === -1) return false;
  comidas.splice(indice, 1);
  return true;
}
