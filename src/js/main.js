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

import { generarRedesSociales } from './redesSociales.js';
import { mostrarAviso, convertirFecha } from './helpers.js';
import { perfil, carrito } from './estado.js';
import {
  generarInicio,
  generarCrearCuenta,
  generarIniciarSesion,
  generarMenu,
  generarPerfil,
  generarItems,
  pintarCarrito
} from './navegacion.js';

const btnTema = document.querySelector('#tema');
const btnMenuHamburguesa = document.querySelector('#menu-hamburguesa');
const divBarraLateral = document.querySelector('#barra-lateral');
const filtroOscuro = document.querySelector('#filtro-oscuro');
const salirBarra = document.querySelector('#salir-barra');
const opcionTema = document.querySelector('#opcion-tema');
const opcionInicio = document.querySelector('#opcion-inicio');
const opcionMenu = document.querySelector('#opcion-menu');
const opcionCrearCuenta = document.querySelector('#opcion-crear-cuenta');
const opcionIniciarSesion = document.querySelector('#opcion-iniciar-sesion');

const navInicio = document.querySelector('#nav_inicio');
const navMenu = document.querySelector('#nav_menu');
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
    btnTema.imagen = '/src/assets/svg/sun.svg';
    opcionTema.imagen = '/src/assets/svg/sun.svg';
    opcionTema.texto = 'Modo Dia';
  } else {
    btnTema.imagen = '/src/assets/svg/moon.svg';
    opcionTema.imagen = '/src/assets/svg/moon.svg';
    opcionTema.texto = 'Modo Oscuro ';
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
  console.log('error');
  cambiarEstadoMenu(true);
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

navPerfil?.addEventListener('click', () => {
  generarPerfil();
});

document.addEventListener('click-ticket', (e) => {
  document.querySelector('dialog-ticket')?.open();
  document.querySelector('dialog-ticket').total = e.detail['total'];
  document.querySelector('dialog-ticket').fecha = convertirFecha(e.detail['fecha']).formatoTicket;
  document.querySelector('dialog-ticket').estado = e.detail['estado'];
  document.querySelector('dialog-ticket').idPedido = e.detail['identificador'];
  document.querySelector('dialog-ticket').nombre = perfil.getNombre();
});

document.addEventListener('add-producto', (e) => {
  mostrarAviso('Sa ha añadido ' + e.detail.nombre);
  carrito.total += Number(e.detail.precio);
  carrito.articulos += 1;
  const existente = carrito.comidas.find((item) => item.nombre === e.detail.nombre);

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
  carrito.total += Number(e.detail.precio);
  carrito.articulos += 1;
  const existente = carrito.comidas.find((item) => item.nombre === e.detail.nombre);

  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.comidas.push({
      nombre: e.detail.nombre,
      precio: Number(e.detail.precio),
      cantidad: 1,
    });
  }
  pintarCarrito();
});

document.addEventListener('item-restado', (e) => {
  const existente = carrito.comidas.find((item) => item.nombre === e.detail.nombre);
  if (!existente) return;

  carrito.total -= Number(e.detail.precio);
  carrito.articulos -= 1;
  existente.cantidad -= 1;

  if (existente.cantidad <= 0) {
    carrito.comidas = carrito.comidas.filter((item) => item.nombre !== e.detail.nombre);
  }

  pintarCarrito();
});


document?.addEventListener('borrar-perfil', () => {
  const dialogBorrar = document.querySelector('#borrar_perfil');
  dialogBorrar?.showModal();
});

document?.addEventListener('editar-perfil', () => {
  const dialogEditar = document.querySelector('#editar_perfil');
  dialogEditar?.showModal();
  dialogEditar.querySelector('form-campo[identificador="nombre"]').valor = perfil.getNombre();
  dialogEditar.querySelector('form-campo[identificador="correo"]').valor = perfil.getCorreo();
  dialogEditar.querySelector('form-campo[identificador="fecha-nacimiento"]').valor =
    perfil.getFechaNacimiento();
  dialogEditar.querySelector('form-campo[identificador="telefono"]').valor = perfil.getTelefono();
});



generarInicio();
