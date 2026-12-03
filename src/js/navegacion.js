import { generarCategorias } from './categorias.js';
import { actualizarComidas, generarComidas } from './comidas.js';
import { generarCamposCrear } from './camposCrear.js';
import { generarCamposIniciar } from './camposIniciar.js';
import { generarTickets } from './tickets.js';
import { generarOpcionesCategoria } from './opcionesCategoria.js';
import {
  apiEditarPerfil,
  apiEliminarPerfil,
  apiLogin,
  apiRegistro,
} from './api.js';
import {
  aplicarUsuarioDesdeApi,
  buscarComidaPorNombre,
  carrito,
  cerrarSesion,
  confirmarPedidoActual,
  esAdmin,
  limpiarCarrito,
  pedidos,
  perfil,
  recargarPedidos,
} from './estado.js';
import { convertirFecha, mostrarAviso } from './helpers.js';
import { inicializarEstadisticas, plantillaEstadisticas } from './estadisticas.js';

const MONEDA_MXN = new Intl.NumberFormat('es-MX', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const HASH_POR_VISTA = {
  inicio: '#inicio',
  menu: '#menu',
  crearCuenta: '#crear-cuenta',
  iniciarSesion: '#iniciar-sesion',
  perfil: '#perfil',
  estadisticas: '#estadisticas',
};

const vistas = {
  inicio: () => `
    <section class="hero">
      <h1 class="hero__titulo">SIN COMIDA NO HAY GLORIA</h1>
      <button type="button" id="ordenar">Ordenar</button>
    </section>
    <section class="tiposComidas" id="categorias">
      <div class="tiposComidas__informacion">
        <h2>Apartados del Menú</h2>
        <em>Mira nuestros distintos tipos de comida</em>
      </div>
    </section>
  `,
  menu: () => `
    <div class="informacion">
      <h1>Menú Titánico</h1>
      <em>Mira nuestras deliciosas comidas</em>
    </div>
    <h2 class="menu__subtitulo-cat">Categorías</h2>
    <div class="opciones-categorias" role="group" aria-label="Filtrar por categoría"></div>
    <div class="contenido_menu">
      <aside class="pedido" aria-label="Resumen de tu pedido">
        <div class="pedido__top">
          <h3>Tu Pedido</h3>
          <p id="articulos_desk">0 artículos</p>
          <functional-card
             imagen="src/assets/svg/trash.svg"
             id="eliminarPedido"
             aria-label="Vaciar pedido"
          ></functional-card>
        </div>
        <hr>
        <div class="pedido__contenido">
          <p>Añade comida para saborear</p>
        </div>
        <div class="final_precio">
          <hr>
          <div>
            <h2>Total</h2>
            <h2 id="precio_desk">$0 MXN</h2>
          </div>
          <button type="button" id="comprar_desk">Comprar</button>
        </div>
      </aside>
    </div>
    <div class="compra">
      <div>
        <p class="articulos" id="articulo">0 artículos</p>
        <p class="precio" id="precio">$0</p>
      </div>
      <button type="button" id="comprar_movil">Ver detalles</button>
    </div>

    <dialog id="dialog_pedido_movil" class="formulario_flotante dialog-pedido-movil" aria-labelledby="titulo_pedido_movil">
      <div class="dialog-comida__header">
        <h2 id="titulo_pedido_movil">Detalles del Pedido</h2>
        <button type="button" id="cerrar_pedido_movil_x" class="btn-cerrar-dialog" aria-label="Cerrar detalles del pedido">✕</button>
      </div>
      <div class="dialog-pedido__meta">
        <span id="movil_pedido_articulos">0 artículos</span>
        <button type="button" id="vaciar_pedido_movil" class="btn-vaciar-movil">Vaciar pedido</button>
      </div>
      <div id="movil_pedido_items" class="dialog-pedido__items"></div>
      <div class="dialog-pedido__resumen">
        <span>Total a pagar</span>
        <strong id="movil_pedido_total">$0.00 MXN</strong>
      </div>
      <div id="movil_pedido_alerta" class="dialog-pedido__alerta" role="alert" hidden>
        <p id="movil_pedido_alerta_texto"></p>
        <button type="button" id="movil_ir_login" class="btn-alerta-login" hidden>Iniciar sesión</button>
      </div>
      <div class="opciones">
        <button type="button" id="confirmar_pedido_movil">Confirmar pedido</button>
        <button type="button" id="cerrar_pedido_movil" class="btn-secundario">Cerrar</button>
      </div>
    </dialog>
  `,
  crearCuenta: () => `
      <form>
        <h1>Crear Cuenta</h1>
        <button type="submit" class="btn-enviar">Registrarme</button>
      </form>
  `,
  iniciarSesion: () => `
      <form>
        <h1>Iniciar Sesión</h1>
        <button type="submit" class="btn-enviar">Iniciar Sesión</button>
      </form>
  `,
  perfil: () => `
    <dialog id="editar_perfil" class="formulario_flotante" aria-labelledby="titulo_editar_perfil">
      <h2 id="titulo_editar_perfil">Editar Perfil</h2>
      <div class="opciones">
        <button type="button" id="confirmar_editar">Editar</button>
        <button type="button" id="cancelar_editar">Cancelar</button>
      </div>
    </dialog>
    <dialog class="confirmacion" id="borrar_perfil" aria-labelledby="titulo_borrar_perfil">
      <h3 id="titulo_borrar_perfil">¿Quieres borrar tu perfil?</h3>
      <div>
        <button type="button" id="si">Sí</button>
        <button type="button" id="no">No</button>
      </div>
    </dialog>
    <dialog class="confirmacion" id="confirmar_modificacion_perfil" aria-labelledby="titulo_confirmar_perfil">
      <h3 id="titulo_confirmar_perfil"></h3>
      <div>
        <button type="button" id="si_confirmar_perfil">Sí</button>
        <button type="button" id="no_confirmar_perfil">No</button>
      </div>
    </dialog>
    <dialog-ticket></dialog-ticket>
    <div class="perfil__columna">
      <perfil-card class="perfil" id="perfil"></perfil-card>
      <button type="button" id="cerrar_sesion_perfil" class="btn-cerrar-sesion">Cerrar sesión</button>
    </div>
    <div class="pedidos" id="pedidos">
      <h2>Pedidos</h2>
      <div id="mensaje_vacio">
        Deberías comprar algo, está muy vacío aquí
      </div>
    </div>
  `,
  estadisticas: () => plantillaEstadisticas(),
};

function actualizarHashSilencioso(nombreVista) {
  const hashDestino = HASH_POR_VISTA[nombreVista];
  if (!hashDestino || window.location.hash === hashDestino) return;
  history.replaceState(null, '', hashDestino);
}

function navegarA(nombreVista) {
  if (nombreVista === 'estadisticas' && !esAdmin()) {
    mostrarAviso('Acceso restringido: solo administradores pueden ver Estadísticas.', {
      tipo: 'error',
    });
    generarInicio();
    return false;
  }

  pintarOpciones();
  document
    .querySelector('#nav_inicio')
    ?.setAttribute('aria-current', nombreVista === 'inicio' ? 'page' : 'false');
  document
    .querySelector('#nav_menu')
    ?.setAttribute('aria-current', nombreVista === 'menu' ? 'page' : 'false');
  document
    .querySelector('#nav_estadisticas')
    ?.setAttribute('aria-current', nombreVista === 'estadisticas' ? 'page' : 'false');

  actualizarHashSilencioso(nombreVista);

  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  });
  const render = vistas[nombreVista];
  if (!render) return false;

  renderizarEnMain(render());
  return true;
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

export function generarInicio() {
  navegarA('inicio');
  const main = document.querySelector('main');
  if (main) main.className = 'inicio';
  document.querySelector('main')?.appendChild(generarCategorias());
  main?.querySelector('#ordenar')?.addEventListener('click', () => {
    generarMenu();
  });
}

function obtenerCategoriaActivaMenu() {
  return (
    document.querySelector('.opciones-categorias opcion-categoria.activa')?.getAttribute('texto') ??
    'Todo'
  );
}

async function procesarCompra({
  dialogMovil = null,
  alertaBox = null,
  alertaTexto = null,
  btnIrLogin = null,
} = {}) {
  const resultado = await confirmarPedidoActual();

  if (!resultado.ok) {
    if (dialogMovil?.open && alertaBox && alertaTexto) {
      alertaTexto.textContent = resultado.mensaje;
      alertaBox.hidden = false;
      if (btnIrLogin) {
        btnIrLogin.hidden = resultado.codigo !== 'sin-sesion';
      }
    } else {
      mostrarAviso(resultado.mensaje, { tipo: 'error' });
    }
    return;
  }

  if (alertaBox) alertaBox.hidden = true;
  if (dialogMovil?.open) dialogMovil.close();

  const pedidoContenido = document.querySelector('.pedido__contenido');
  if (pedidoContenido) {
    pedidoContenido.innerHTML = '<p>Ñami Ñami añade comida para saborear</p>';
  }

  actualizarComidas(obtenerCategoriaActivaMenu());
  pintarCarrito();
  mostrarAviso(`¡Pedido #${resultado.orden.getId()} confirmado con éxito!`, {
    tipo: 'exito',
    duracion: 2500,
  });
}

export function renderizarDetallesMovil() {
  const dialogMovil = document.querySelector('#dialog_pedido_movil');
  if (!dialogMovil) return;

  const contenedorItems = dialogMovil.querySelector('#movil_pedido_items');
  const totalEl = dialogMovil.querySelector('#movil_pedido_total');
  const articulosEl = dialogMovil.querySelector('#movil_pedido_articulos');
  const btnConfirmar = dialogMovil.querySelector('#confirmar_pedido_movil');
  const alertaBox = dialogMovil.querySelector('#movil_pedido_alerta');

  if (alertaBox) alertaBox.hidden = true;

  if (contenedorItems) {
    if (carrito.comidas.length === 0) {
      contenedorItems.innerHTML = '<p class="dialog-pedido__vacio">Tu pedido está vacío.</p>';
    } else {
      generarItems(contenedorItems);
    }
  }

  if (totalEl) totalEl.textContent = `$${MONEDA_MXN.format(carrito.total)} MXN`;
  if (articulosEl) {
    articulosEl.textContent = `${carrito.articulos} ${carrito.articulos === 1 ? 'artículo' : 'artículos'}`;
  }
  if (btnConfirmar) {
    btnConfirmar.disabled = carrito.articulos <= 0;
  }
}

export function generarMenu(categoria) {
  navegarA('menu');
  const main = document.querySelector('main');
  if (main) main.className = 'menu';
  generarOpcionesCategoria(document.querySelector('.opciones-categorias'), categoria ?? 'Todo');
  document.querySelector('.contenido_menu')?.appendChild(generarComidas(categoria));
  document.querySelector('.compra')?.classList.toggle('ocultar', carrito.articulos < 1);

  const dialogMovil = document.querySelector('#dialog_pedido_movil');
  const alertaBox = document.querySelector('#movil_pedido_alerta');
  const alertaTexto = document.querySelector('#movil_pedido_alerta_texto');
  const btnIrLogin = document.querySelector('#movil_ir_login');

  const vaciarPedido = () => {
    limpiarCarrito();
    const contenido = document.querySelector('.pedido__contenido');
    if (contenido) {
      contenido.innerHTML = '<p>Ñami Ñami añade comida para saborear</p>';
    }
    pintarCarrito();
  };

  document.querySelector('#eliminarPedido')?.addEventListener('click', vaciarPedido);
  document.querySelector('#vaciar_pedido_movil')?.addEventListener('click', () => {
    vaciarPedido();
    renderizarDetallesMovil();
  });

  document.querySelector('#comprar_desk')?.addEventListener('click', () => {
    procesarCompra();
  });

  document.querySelector('#comprar_movil')?.addEventListener('click', () => {
    renderizarDetallesMovil();
    dialogMovil?.showModal();
  });

  document.querySelector('#cerrar_pedido_movil_x')?.addEventListener('click', () => {
    dialogMovil?.close();
  });

  document.querySelector('#cerrar_pedido_movil')?.addEventListener('click', () => {
    dialogMovil?.close();
  });

  btnIrLogin?.addEventListener('click', () => {
    dialogMovil?.close();
    generarIniciarSesion();
  });

  document.querySelector('#confirmar_pedido_movil')?.addEventListener('click', () => {
    procesarCompra({ dialogMovil, alertaBox, alertaTexto, btnIrLogin });
  });

  if (carrito.articulos > 0) generarItems(document.querySelector('.pedido__contenido'));
  pintarCarrito();
}

export function generarItems(contenedor) {
  if (!contenedor) return;
  contenedor.innerHTML = '';
  carrito.comidas.forEach((comida) => {
    const item = document.createElement('item-comida');
    const producto = buscarComidaPorNombre(comida.nombre);
    item.nombre = comida.nombre;
    item.precio = comida.precio;
    item.maximo = producto ? producto.getStock() : 99;
    item.cantidad = comida.cantidad;

    contenedor.appendChild(item);
  });
}

export function generarCrearCuenta() {
  navegarA('crearCuenta');
  const form = document.querySelector('form');
  const main = document.querySelector('main');
  if (main) main.className = 'formulario';
  form?.insertBefore(generarCamposCrear(), form.querySelector('button'));
  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const campos = [...form.querySelectorAll('form-campo')];
    const todosValidos = campos.every((campo) => campo.validar());

    if (!todosValidos) {
      mostrarAviso('Error no se han rellenado los campos', { tipo: 'error' });
      return;
    }

    const { nombre, correo, fechaNacimiento, telefono, password } = leerCamposFormulario(form);

    try {
      const res = await apiRegistro({ nombre, correo, fechaNacimiento, telefono, password });
      aplicarUsuarioDesdeApi(res.usuario);
      mostrarAviso('¡Usuario Creado!', { tipo: 'exito' });
      generarPerfil();
    } catch (err) {
      if (err.message?.toLowerCase().includes('fecha')) {
        form.querySelector('form-campo[identificador="fecha-nacimiento"]')?.marcarError(err.message);
      }
      mostrarAviso(err.message || 'No se pudo crear la cuenta.', { tipo: 'error' });
    }
  });
}

export function generarIniciarSesion() {
  navegarA('iniciarSesion');
  const form = document.querySelector('form');
  const main = document.querySelector('main');
  if (main) main.className = 'formulario';
  if (form) {
    const boton = form.querySelector('button');
    form.insertBefore(generarCamposIniciar(), boton);
  }
  form?.addEventListener('submit', async (e) => {
    e.preventDefault();

    const campos = [...form.querySelectorAll('form-campo')];
    const todosValidos = campos.every((campo) => campo.validar());

    if (!todosValidos) {
      mostrarAviso('Error: no se han rellenado los campos correctamente.', { tipo: 'error' });
      return;
    }

    const { correo, password } = leerCamposFormulario(form);

    try {
      const res = await apiLogin({ correo, password });
      const usuarioActivo = aplicarUsuarioDesdeApi(res.usuario);
      await recargarPedidos();
      const rol = usuarioActivo?.getRol();
      mostrarAviso(
        rol === 'admin'
          ? `Sesión iniciada como administrador (${usuarioActivo.getNombre()}).`
          : 'Sesión iniciada correctamente.',
        { tipo: 'exito' }
      );
      generarInicio();
    } catch (err) {
      mostrarAviso(err.message || 'No se pudo iniciar sesión.', { tipo: 'error' });
    }
  });
}

export async function generarPerfil() {
  if (!perfil) {
    mostrarAviso('Debes iniciar sesión para ver tu perfil.', { tipo: 'advertencia' });
    generarIniciarSesion();
    return;
  }

  navegarA('perfil');
  try {
    await recargarPedidos();
  } catch {
    // muestra los pedidos ya cargados si falla la recarga
  }

  const mensajeVacio = document.querySelector('#mensaje_vacio');
  const contenedorPedidos = document.querySelector('#pedidos');
  const main = document.querySelector('main');
  const dialogBorrar = document.querySelector('#borrar_perfil');
  const dialogEditar = document.querySelector('#editar_perfil');
  const dialogConfirmarPerfil = document.querySelector('#confirmar_modificacion_perfil');
  const tituloConfirmarPerfil = document.querySelector('#titulo_confirmar_perfil');
  if (!main || !dialogEditar) return;

  let accionPendientePerfil = null;
  const pedirConfirmacionPerfil = (mensaje, alConfirmar) => {
    if (!dialogConfirmarPerfil) {
      alConfirmar();
      return;
    }
    if (tituloConfirmarPerfil) tituloConfirmarPerfil.textContent = mensaje;
    accionPendientePerfil = alConfirmar;
    dialogConfirmarPerfil.showModal();
  };

  dialogConfirmarPerfil?.querySelector('#si_confirmar_perfil')?.addEventListener('click', async () => {
    const accion = accionPendientePerfil;
    accionPendientePerfil = null;
    dialogConfirmarPerfil.close();
    if (accion) await accion();
  });

  dialogConfirmarPerfil?.querySelector('#no_confirmar_perfil')?.addEventListener('click', () => {
    accionPendientePerfil = null;
    dialogConfirmarPerfil.close();
  });

  dialogEditar.insertBefore(generarCamposCrear(), dialogEditar.querySelector('div'));
  main.className = 'usuario';
  const contenedorPerfil = main.querySelector('#perfil');
  contenedorPerfil.nombre = perfil?.getNombre() ?? 'Usuario';
  contenedorPerfil.correo = perfil?.getCorreo() ?? '';
  contenedorPerfil.fechaNacimiento = convertirFecha(
    perfil?.getFechaNacimiento() ?? '2000-01-01'
  ).fecha_nacimiento;

  dialogEditar.querySelector('#confirmar_editar')?.addEventListener('click', () => {
    const camposSinPass = [...dialogEditar.querySelectorAll('form-campo')].filter(
      (campo) => campo.getAttribute('identificador') !== 'password'
    );
    const campoPass = dialogEditar.querySelector('form-campo[identificador="password"]');
    const validos =
      camposSinPass.every((campo) => campo.validar()) &&
      (!campoPass?.valor || campoPass.validar());

    if (!validos) {
      mostrarAviso('Revisa los datos del perfil antes de guardar.', { tipo: 'error' });
      return;
    }

    const { nombre, correo, fechaNacimiento, telefono, password } =
      leerCamposFormulario(dialogEditar);

    pedirConfirmacionPerfil('¿Quieres guardar los cambios de tu perfil?', async () => {
      try {
        const res = await apiEditarPerfil({
          nombre,
          correo,
          fechaNacimiento,
          telefono,
          password,
        });
        aplicarUsuarioDesdeApi(res.usuario);
        dialogEditar?.close();
        pintarPerfil();
        mostrarAviso('Perfil actualizado.', { tipo: 'exito' });
      } catch (err) {
        if (err.message?.toLowerCase().includes('fecha')) {
          dialogEditar
            .querySelector('form-campo[identificador="fecha-nacimiento"]')
            ?.marcarError(err.message);
        }
        mostrarAviso(err.message || 'No se pudo actualizar el perfil.', { tipo: 'error' });
      }
    });
  });

  dialogEditar.querySelector('#cancelar_editar')?.addEventListener('click', () => {
    pedirConfirmacionPerfil('¿Quieres cancelar la edición de tu perfil?', () => {
      dialogEditar?.close();
    });
  });

  dialogEditar.addEventListener('cancel', (e) => {
    e.preventDefault();
    pedirConfirmacionPerfil('¿Quieres cancelar la edición de tu perfil?', () => {
      dialogEditar?.close();
    });
  });

  dialogBorrar?.querySelector('#si')?.addEventListener('click', async () => {
    try {
      await apiEliminarPerfil();
      aplicarUsuarioDesdeApi(null);
      limpiarCarrito();
      dialogBorrar?.close();
      mostrarAviso('Tu perfil fue eliminado.', { tipo: 'info' });
      generarInicio();
    } catch (err) {
      mostrarAviso(err.message || 'No se pudo borrar el perfil.', { tipo: 'error' });
    }
  });

  dialogBorrar?.querySelector('#no')?.addEventListener('click', () => {
    dialogBorrar.close();
  });

  document.querySelector('#cerrar_sesion_perfil')?.addEventListener('click', async () => {
    await cerrarSesion();
    mostrarAviso('Sesión cerrada.', { tipo: 'info' });
    generarInicio();
  });

  const pedidosUsuario = pedidos.filter((ticket) => ticket.getIdUsuario() === perfil.getId());
  if (mensajeVacio && pedidosUsuario.length > 0) {
    mensajeVacio.remove();
  }

  contenedorPedidos?.appendChild(generarTickets());
}

export function generarEstadisticas() {
  if (!navegarA('estadisticas')) {
    return false;
  }
  const main = document.querySelector('main');
  if (main) {
    main.className = 'estadisticas';
    main._estadisticasAbort?.abort();
    main._estadisticasAbort = new AbortController();
    inicializarEstadisticas(main);
  }
  return true;
}

export function pintarCarrito() {
  const barraMovil = document.querySelector('.compra');
  const finalPrecio = document.querySelector('.final_precio');
  if (!barraMovil || !finalPrecio) return;

  barraMovil.classList.toggle('ocultar', carrito.articulos < 1);
  finalPrecio.classList.toggle('mostrar', carrito.articulos > 0);
  const precio = document.querySelector('#precio');
  const precioDesk = document.querySelector('#precio_desk');
  const articulos = document.querySelector('#articulo');
  const articulosDesk = document.querySelector('#articulos_desk');

  if (precio) precio.textContent = `$${MONEDA_MXN.format(carrito.total)}`;
  if (precioDesk) precioDesk.textContent = `$${MONEDA_MXN.format(carrito.total)} MXN`;
  if (articulos) {
    articulos.textContent = `${carrito.articulos} ${carrito.articulos === 1 ? 'artículo' : 'artículos'}`;
  }
  if (articulosDesk) {
    articulosDesk.textContent = `${carrito.articulos} ${carrito.articulos === 1 ? 'artículo' : 'artículos'}`;
  }

  if (document.querySelector('#dialog_pedido_movil')?.open) {
    renderizarDetallesMovil();
  }
}

export function pintarPerfil() {
  const contenedorPerfil = document.querySelector('#perfil');
  if (!contenedorPerfil || !perfil) return;
  contenedorPerfil.nombre = perfil.getNombre();
  contenedorPerfil.correo = perfil.getCorreo();
  contenedorPerfil.fechaNacimiento = convertirFecha(
    perfil.getFechaNacimiento() ?? '2000-01-01'
  ).fecha_nacimiento;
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

export function pintarOpciones() {
  const haySesion = perfil != null;
  const admin = esAdmin();

  document.querySelector('#opcion-salir-cuenta')?.classList.toggle('ocultar', !haySesion);
  document.querySelector('#opcion-salir-cuenta')?.classList.toggle('mostrar', haySesion);
  document.querySelector('#opcion-crear-cuenta')?.classList.toggle('ocultar', haySesion);
  document.querySelector('#opcion-iniciar-sesion')?.classList.toggle('ocultar', haySesion);
  document.querySelector('#botones_registro')?.classList.toggle('ocultar', haySesion);
  document.querySelector('#opcion-perfil')?.classList.toggle('mostrar', haySesion);
  document.querySelector('#nav_perfil')?.classList.toggle('mostrar', haySesion);

  document.querySelectorAll('.nav-admin').forEach((el) => {
    el.classList.toggle('ocultar', !admin);
  });
}
