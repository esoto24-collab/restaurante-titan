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
import { generarCategorias } from './categorias.js';
import { generarComidas } from './comidas.js';
import { generarCamposCrear } from './camposCrear.js';
import { generarCamposIniciar } from './camposIniciar.js';
import { generarTickets } from './tickets.js';
import { crearUsuario } from './factory.js';

let perfil = null;
let carrito = {
  articulos: 0,
  total: 0,
  comidas: [],
};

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

function renderizarEnMain(html, { reemplazar = true } = {}) {
  const main = document.querySelector('main');
  if (!main) return;

  if (reemplazar) {
    main.innerHTML = html;
  } else {
    main.insertAdjacentHTML('beforeend', html);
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

const vistas = {
  inicio: () => `
    <section class="hero">
      SIN COMIDA NO HAY GLORIA
      <button id="ordenar">Ordenar</button>
    </section>
    <section class="tiposComidas" id="categorias">
      <div class="tiposComidas__informacion">
      <h1>Apartados Menu</h1>
      <em>Mira nuestros distintos tipos de comida</em>
    </div>
  </section>
  `,
  menu: () => `
    <div class="informacion">
      <h1>Menu Titanico</h1>
      <em>Mira nuestras deliciosas comidas</em>
    </div>
    <h3>Categorias</h3>
    <div class="opciones-categorias">
      <opcion-categoria texto="Hamburguesa"></opcion-categoria>
      <opcion-categoria texto="Pizza"></opcion-categoria>
      <opcion-categoria texto="Papas"></opcion-categoria>
    </div>
    <div class="contenido_menu">
      <div class="pedido">
        <div class="pedido__top">
          <h3>Tu Pedido</h3>
          <p id="articulos_desk">20 articulos</p>
          <functional-card
             imagen="/src/assets/svg/trash.svg"
             id="eliminarPedido"
          ></functional-card>
        </div>
        <hr>
        <div class="pedido__contenido">
        </div>

        <div class="final_precio">
                <hr>
          <div>
              <h2>Total</h2>
              <h2 id="precio_desk">$200 MXN</h2>
          </div>
          <button>Comprar</button>
        </div>
    </div>
    <div class="compra">
      <div>
        <p class="articulos" id="articulo">0 articulos</p>
        <p class="precio" id="precio">$120</p>
      </div>
      <button>Comprar</button>
    </div>
  `,
  crearCuenta: () => `
      <form>
        <h1>Crear Cuenta</h1>
        <button class="btn-enviar">Registrarme</button>
      </form>
  `,
  iniciarSesion: () => `
      <form>
        <h1>Iniciar Sesion</h1>
        <button class="btn-enviar">Registrarme</button>
      </form>
  `,
  perfil: () => `
    <dialog id="editar_perfil" class="formulario_flotante">
      <h2>Editar Perfil</h2>
      <div class="opciones">
        <button id="confirmar_editar">Editar</button>
        <button id="cancelar_editar">Cancelar</button>
      </div>
    </dialog>
    <dialog class="confirmacion" id="borrar_perfil">
      <h3>¿Quieres borrar tu perfil?</h3>
      <div>
        <button id="si">Si</button>
        <button id="no">No</button>
      </div>
    </dialog>
    <dialog-ticket></dialog-ticket>
      <perfil-card class="perfil" id="perfil"></perfil-card>
      <div class="pedidos" id="pedidos">
        <h2>Pedidos</h2>
      </div>
  `,
};

function navegarA(nombreVista) {
  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  });
  const render = vistas[nombreVista];
  if (!render) return;

  renderizarEnMain(render());
}

function generarInicio() {
  navegarA('inicio');
  const main = document.querySelector('main');
  if (main) main.className = 'inicio';
  document.querySelector('main')?.appendChild(generarCategorias());
  main.querySelector('#ordenar')?.addEventListener('click', () => {
    generarMenu();
  });
}

function generarMenu() {
  navegarA('menu');
  const main = document.querySelector('main');
  if (main) main.className = 'menu';
  document.querySelector('.contenido_menu')?.appendChild(generarComidas());
  document.querySelector('.compra').classList.toggle('ocultar', carrito.articulos < 1);

  document.querySelector('#eliminarPedido').addEventListener('click', () => {
    carrito.articulos = 0;
    carrito.total = 0;
    carrito.comidas = []
    document.querySelector('.pedido__contenido').innerHTML = '';
    pintarCarrito();
  });

  generarItems(document.querySelector('.pedido__contenido'));
  pintarCarrito();
}

function generarItems(contenedor) {
  contenedor.innerHTML=""
  carrito.comidas.map((comida) => {
    const item = document.createElement('item-comida');
    item.nombre = comida.nombre;
    item.precio = comida.precio;
    item.cantidad = comida.cantidad;

    contenedor.appendChild(item);
  });
}

function generarCrearCuenta() {
  navegarA('crearCuenta');
  const form = document.querySelector('form');
  const main = document.querySelector('main');
  if (main) main.className = 'formulario';
  form?.insertBefore(generarCamposCrear(), form.querySelector('button'));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const campos = [...form.querySelectorAll('form-campo')];
    const todosValidos = campos.every((campo) => campo.validar());
    mostrarAviso('Error no se han rellenado los campos', { tipo: 'error' });

    if (!todosValidos) {
      return;
    }

    const { nombre, correo, fechaNacimiento, telefono, password } = leerCamposFormulario(form);

    const nuevoUsuario = crearUsuario(nombre, correo, fechaNacimiento, telefono, password);
    perfil = nuevoUsuario;
    mostrarAviso('¡Usuario Creado!', { tipo: 'exito' });
    generarPerfil();
  });
}

function generarIniciarSesion() {
  navegarA('iniciarSesion');
  const form = document.querySelector('form');
  const main = document.querySelector('main');
  if (main) main.className = 'formulario';
  form?.insertBefore(generarCamposIniciar(), form.querySelector('button'));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
  });
}

function generarPerfil() {
  navegarA('perfil');
  const pedidos = document.querySelector('#pedidos');
  const main = document.querySelector('main');
  const dialogBorrar = document.querySelector('#borrar_perfil');
  const dialogEditar = document.querySelector('#editar_perfil');
  dialogEditar.insertBefore(generarCamposCrear(), dialogEditar.querySelector('div'));
  if (main) main.className = 'usuario';
  const contenedorPerfil = main.querySelector('#perfil');
  contenedorPerfil.nombre = perfil?.getNombre() ?? 'EY';
  contenedorPerfil.correo = perfil?.getCorreo() ?? 'EY';
  contenedorPerfil.fechaNacimiento = convertirFecha(
    perfil?.getFechaNacimiento() ?? '1/1/1'
  ).fecha_nacimiento;

  dialogEditar.querySelector('#confirmar_editar')?.addEventListener('click', () => {
    dialogEditar?.close();
    const { nombre, correo, fechaNacimiento, telefono } = leerCamposFormulario(dialogEditar);
    perfil?.setNombre(nombre);
    perfil?.setCorreo(correo);
    perfil?.setFechaNacimiento(fechaNacimiento);
    perfil?.setTelefono(telefono);
    pintarPerfil();
  });

  dialogEditar.querySelector('#cancelar_editar')?.addEventListener('click', () => {
    dialogEditar?.close();
  });

  dialogBorrar?.querySelector('#si').addEventListener('click', () => {
    dialogBorrar?.close();
    generarInicio();
    perfil = null;
  });

  dialogBorrar?.querySelector('#no').addEventListener('click', () => {
    dialogBorrar.close();
  });

  pedidos?.appendChild(generarTickets());
}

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

function convertirFecha(textoFecha, { sigloCorto = 2000, locale = 'es-MX' } = {}) {
  if (typeof textoFecha !== 'string' || !textoFecha.trim()) {
    throw new Error(`Formato de fecha inválido: "${textoFecha}"`);
  }

  const limpia = textoFecha.trim();
  let diaStr;
  let mesStr;
  let anioStr;

  if (/^\d{4}-\d{2}-\d{2}$/.test(limpia)) {
    [anioStr, mesStr, diaStr] = limpia.split('-');
  } else {
    const partes = limpia.replace(/\s*\/\s*/g, '/').split('/');
    if (partes.length !== 3) {
      throw new Error(`Formato de fecha inválido: "${textoFecha}"`);
    }
    [diaStr, mesStr, anioStr] = partes;
  }

  const dia = Number(diaStr);
  const mes = Number(mesStr);
  let anio = Number(anioStr);

  if (Number.isNaN(dia) || Number.isNaN(mes) || Number.isNaN(anio)) {
    throw new Error(`La fecha contiene valores no numéricos: "${textoFecha}"`);
  }

  if (anioStr.length <= 2) {
    anio += sigloCorto;
  }

  const fecha = new Date(anio, mes - 1, dia);

  const esValida =
    fecha.getFullYear() === anio && fecha.getMonth() === mes - 1 && fecha.getDate() === dia;

  if (!esValida) {
    throw new Error(`Fecha inexistente en el calendario: "${textoFecha}"`);
  }

  const capitalizar = (str) => str.charAt(0).toUpperCase() + str.slice(1);

  const diaSemana = capitalizar(new Intl.DateTimeFormat(locale, { weekday: 'long' }).format(fecha));
  const nombreMes = capitalizar(new Intl.DateTimeFormat(locale, { month: 'long' }).format(fecha));

  const formatoTicket = `${diaSemana}, ${nombreMes} ${dia}, ${anio}`;
  const fecha_nacimiento = `${dia} de ${nombreMes} de ${anio}`;

  return {
    dia,
    mes,
    anio,
    diaSemana,
    nombreMes,
    formatoTicket,
    date: fecha,
    fecha_nacimiento,
  };
}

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
  carrito.total -= Number(e.detail.precio);
  carrito.articulos -= 1;
  const existente = carrito.comidas.find((item) => item.nombre === e.detail.nombre);

  if (existente) {
    existente.cantidad -= 1;
  } 
  
  pintarCarrito();
});

function pintarCarrito() {
  document.querySelector('.compra').classList.toggle('ocultar', carrito.articulos < 1);
  document.querySelector('.final_precio').classList.toggle('mostrar', carrito.articulos > 0);
  const precio = document.querySelector('#precio');
  const precio_desk = document.querySelector('#precio_desk');
  const articulos = document.querySelector('#articulo');
  const articulos_desk = document.querySelector('#articulos_desk');
  precio.textContent = `$ ${carrito.total}`;
  precio_desk.textContent = `$ ${carrito.total}`;
  articulos.textContent = `${carrito.articulos} articulos`;
  articulos_desk.textContent = `${carrito.articulos} articulos`;
}

function pintarPerfil() {
  const contenedorPerfil = document.querySelector('#perfil');
  contenedorPerfil.nombre = perfil.getNombre();
}

function leerCamposFormulario(contenedor) {
  const obtenerValor = (id) =>
    contenedor.querySelector(`form-campo[identificador="${id}"]`)?.valor ?? '';

  return {
    nombre: obtenerValor('nombre'),
    correo: obtenerValor('correo'),
    fechaNacimiento: obtenerValor('fecha-nacimiento'),
    telefono: obtenerValor('telefono'),
    password: obtenerValor('password'),
  };
}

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

function mostrarAviso(mensaje, { tipo = 'info', duracion = 1500 } = {}) {
  document.querySelector('aviso-pop')?.cerrar();

  const popup = document.createElement('aviso-pop');
  popup.setAttribute('mensaje', mensaje);
  popup.setAttribute('tipo', tipo);
  popup.setAttribute('duracion', String(duracion));

  document.body.appendChild(popup);
  return popup;
}

generarMenu();
