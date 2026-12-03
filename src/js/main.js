import '../components/socialCard/socialCard.js';
import '../components/functionalCard/functionalCard.js';
import '../components/formCampo/formCampo.js';
import '../components/categoriaCard/categoriaCard.js';
import '../components/titanTitulo/titanTitulo.js';
import '../components/opcionMenu/opcionMenu.js';
import '../components/opcionCategoria/opcionCategoria.js';
import '../components/comidaCard/comidaCard.js';
import '../components/ticketCard/ticketCard.js';
import '../components/dialogTicket/dialogTicket.js';
import '../components/perfilCard/perfilCard.js';
import '../components/avisoPop/avisoPop.js';
import '../components/itemComida/itemComida.js';
import '../components/comidaItem/comidaItem.js';

import { generarRedesSociales } from './redesSociales.js';
import { mostrarAviso, convertirFecha } from './helpers.js';
import {
  buscarComidaPorNombre,
  cargarEstadoInicial,
  carrito,
  cerrarSesion,
  perfil,
} from './estado.js';
import {
  generarInicio,
  generarCrearCuenta,
  generarIniciarSesion,
  generarMenu,
  generarPerfil,
  generarEstadisticas,
  generarItems,
  pintarCarrito,
  renderizarDetallesMovil,
} from './navegacion.js';

const btnTema = document.querySelector('#tema');
const btnMenuHamburguesa = document.querySelector('#menu-hamburguesa');
const divBarraLateral = document.querySelector('#barra-lateral');
const filtroOscuro = document.querySelector('#filtro-oscuro');
const salirBarra = document.querySelector('#salir-barra');
const opcionTema = document.querySelector('#opcion-tema');
const opcionInicio = document.querySelector('#opcion-inicio');
const opcionMenu = document.querySelector('#opcion-menu');
const opcionEstadisticas = document.querySelector('#opcion-estadisticas');
const opcionCrearCuenta = document.querySelector('#opcion-crear-cuenta');
const opcionIniciarSesion = document.querySelector('#opcion-iniciar-sesion');
const opcionSalirCuenta = document.querySelector('#opcion-salir-cuenta');

const navTitulo = document.querySelector('#titulo');
const navInicio = document.querySelector('#nav_inicio');
const navMenu = document.querySelector('#nav_menu');
const navEstadisticas = document.querySelector('#nav_estadisticas');
const navCrear = document.querySelector('#nav_crear');
const navIniciar = document.querySelector('#nav_iniciar');
const navPerfil = document.querySelector('#nav_perfil');

const opcionPerfil = document.querySelector('#opcion-perfil');
const root = document.documentElement;

document.querySelector('footer').prepend(generarRedesSociales());

function cambiarEstadoMenu(ocultar) {
  divBarraLateral.classList.toggle('ocultar', ocultar);
  filtroOscuro.classList.toggle('ocultar', ocultar);
  document.body.classList.toggle('sin-scroll', !ocultar);
}

function cambiarTema() {
  root.classList.toggle('dark');
  if (root.classList.contains('dark')) {
    btnTema.imagen = 'src/assets/svg/sun.svg';
    opcionTema.imagen = 'src/assets/svg/sun.svg';
    opcionTema.texto = 'Modo Día';
  } else {
    btnTema.imagen = 'src/assets/svg/moon.svg';
    opcionTema.imagen = 'src/assets/svg/moon.svg';
    opcionTema.texto = 'Modo Oscuro';
  }
}

btnMenuHamburguesa?.addEventListener('click', () => {
  const estaOculta = divBarraLateral.classList.contains('ocultar');
  cambiarEstadoMenu(!estaOculta);
});

filtroOscuro?.addEventListener('click', () => {
  cambiarEstadoMenu(true);
});

salirBarra?.addEventListener('click', () => {
  cambiarEstadoMenu(true);
});

btnTema?.addEventListener('click', cambiarTema);
opcionTema?.addEventListener('click', () => {
  cambiarEstadoMenu(true);
  cambiarTema();
});

opcionInicio?.addEventListener('click', () => {
  generarInicio();
  cambiarEstadoMenu(true);
});

opcionMenu?.addEventListener('click', () => {
  generarMenu();
  cambiarEstadoMenu(true);
});

opcionEstadisticas?.addEventListener('click', () => {
  generarEstadisticas();
  cambiarEstadoMenu(true);
});

opcionCrearCuenta?.addEventListener('click', () => {
  generarCrearCuenta();
  cambiarEstadoMenu(true);
});

opcionIniciarSesion?.addEventListener('click', () => {
  generarIniciarSesion();
  cambiarEstadoMenu(true);
});

opcionPerfil?.addEventListener('click', () => {
  generarPerfil();
  cambiarEstadoMenu(true);
});

opcionSalirCuenta?.addEventListener('click', async () => {
  await cerrarSesion();
  cambiarEstadoMenu(true);
  mostrarAviso('Sesión cerrada.', { tipo: 'info' });
  generarInicio();
});

navTitulo?.addEventListener('click', () => {
  generarInicio();
});

navInicio?.addEventListener('click', () => {
  generarInicio();
});

navCrear?.addEventListener('click', () => {
  generarCrearCuenta();
});

navIniciar?.addEventListener('click', () => {
  generarIniciarSesion();
});

navMenu?.addEventListener('click', () => {
  generarMenu();
});

navEstadisticas?.addEventListener('click', () => {
  generarEstadisticas();
});

navPerfil?.addEventListener('click', () => {
  generarPerfil();
});

document.addEventListener('click-ticket', (e) => {
  const dialogTicket = document.querySelector('dialog-ticket');
  if (!dialogTicket) return;
  dialogTicket.total = e.detail['total'];
  dialogTicket.fecha = convertirFecha(e.detail['fecha']).formatoTicket;
  dialogTicket.estado = e.detail['estado'];
  dialogTicket.idPedido = e.detail['identificador'];
  dialogTicket.nombre = perfil?.getNombre() ?? 'Cliente';
  dialogTicket.open();
});

document.addEventListener('add-producto', (e) => {
  const producto = buscarComidaPorNombre(e.detail.nombre);
  const stockDisponible = producto ? producto.getStock() : 99;
  const existente = carrito.comidas.find((item) => item.nombre === e.detail.nombre);
  const cantidadActual = existente ? existente.cantidad : 0;

  if (cantidadActual >= stockDisponible) {
    mostrarAviso(`No hay más stock disponible de ${e.detail.nombre}.`, { tipo: 'advertencia' });
    return;
  }

  mostrarAviso('Se ha añadido ' + e.detail.nombre);
  carrito.total += Number(e.detail.precio);
  carrito.articulos += 1;

  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.comidas.push({
      nombre: e.detail.nombre,
      precio: Number(e.detail.precio),
      cantidad: 1,
    });
  }
  generarItems(document.querySelector('.pedido__contenido'));
  pintarCarrito();
});

document.addEventListener('item-sumado', (e) => {
  const producto = buscarComidaPorNombre(e.detail.nombre);
  const stockDisponible = producto ? producto.getStock() : 99;
  const existente = carrito.comidas.find((item) => item.nombre === e.detail.nombre);

  if (existente && existente.cantidad >= stockDisponible) {
    mostrarAviso(`Stock máximo alcanzado para ${e.detail.nombre}.`, { tipo: 'advertencia' });
    return;
  }

  carrito.total += Number(e.detail.precio);
  carrito.articulos += 1;

  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.comidas.push({
      nombre: e.detail.nombre,
      precio: Number(e.detail.precio),
      cantidad: 1,
    });
  }
  generarItems(document.querySelector('.pedido__contenido'));
  pintarCarrito();
});

document.addEventListener('item-restado', (e) => {
  const existente = carrito.comidas.find((item) => item.nombre === e.detail.nombre);
  if (!existente) return;

  carrito.total = Math.max(0, carrito.total - Number(e.detail.precio));
  carrito.articulos = Math.max(0, carrito.articulos - 1);
  existente.cantidad -= 1;

  if (existente.cantidad <= 0) {
    carrito.comidas = carrito.comidas.filter((item) => item.nombre !== e.detail.nombre);
  }

  const contenidoDesk = document.querySelector('.pedido__contenido');
  if (carrito.articulos === 0 && contenidoDesk) {
    contenidoDesk.innerHTML = '<p>Añade comida para saborear</p>';
  } else {
    generarItems(contenidoDesk);
  }

  pintarCarrito();
  if (document.querySelector('#dialog_pedido_movil')?.open) {
    renderizarDetallesMovil();
  }
});

document?.addEventListener('borrar-perfil', () => {
  const dialogBorrar = document.querySelector('#borrar_perfil');
  dialogBorrar?.showModal();
});

document?.addEventListener('editar-perfil', () => {
  const dialogEditar = document.querySelector('#editar_perfil');
  if (!dialogEditar || !perfil) return;
  dialogEditar.showModal();
  dialogEditar.querySelector('form-campo[identificador="nombre"]').valor = perfil.getNombre();
  dialogEditar.querySelector('form-campo[identificador="correo"]').valor = perfil.getCorreo();
  dialogEditar.querySelector('form-campo[identificador="fecha-nacimiento"]').valor =
    perfil.getFechaNacimiento();
  dialogEditar.querySelector('form-campo[identificador="telefono"]').valor = perfil.getTelefono();
});

function navegarDesdeHash() {
  const hash = window.location.hash.toLowerCase();
  switch (hash) {
    case '#menu':
      generarMenu();
      break;
    case '#estadisticas':
      generarEstadisticas();
      break;
    case '#perfil':
      generarPerfil();
      break;
    case '#crear-cuenta':
      generarCrearCuenta();
      break;
    case '#iniciar-sesion':
      generarIniciarSesion();
      break;
    default:
      generarInicio();
      break;
  }
}

document?.addEventListener('borrar-comida', () => {});

window.addEventListener('hashchange', navegarDesdeHash);

(async () => {
  await cargarEstadoInicial();
  navegarDesdeHash();
})();
