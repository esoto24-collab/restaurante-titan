import { generarCategorias } from './categorias.js';
import { generarComidas } from './comidas.js';
import { generarCamposCrear } from './camposCrear.js';
import { generarCamposIniciar } from './camposIniciar.js';
import { generarTickets } from './tickets.js';
import { crearUsuario, crearOrden } from './factory.js';
import { generarOpcionesCategoria } from './opcionesCategoria.js';
import { perfil, carrito, setPerfil, usuarios, pedidos } from './estado.js';
import { convertirFecha, mostrarAviso } from './helpers.js';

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
             imagen="/src/assets/svg/trash.svg"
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
    <dialog-ticket></dialog-ticket>
      <perfil-card class="perfil" id="perfil"></perfil-card>
      <div class="pedidos" id="pedidos">
        <h2>Pedidos</h2>
        <div id="mensaje_vacio">
        Deberias comprar algo, esta muy vacio aqui
        <div>
      </div>
  `,
};

function navegarA(nombreVista) {
  pintarOpciones();
  document
    .querySelector('#nav_inicio')
    ?.setAttribute('aria-current', nombreVista === 'inicio' ? 'page' : 'false');
  document
    .querySelector('#nav_menu')
    ?.setAttribute('aria-current', nombreVista === 'menu' ? 'page' : 'false');
  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  });
  const render = vistas[nombreVista];
  if (!render) return;

  renderizarEnMain(render());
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
  main.querySelector('#ordenar')?.addEventListener('click', () => {
    generarMenu();
  });
}

export function generarMenu(categoria) {
  console.log(categoria);
  navegarA('menu');
  const main = document.querySelector('main');
  if (main) main.className = 'menu';
  generarOpcionesCategoria(document.querySelector('.opciones-categorias'), categoria ?? 'Todo');
  document.querySelector('.contenido_menu')?.appendChild(generarComidas(categoria));
  document.querySelector('.compra').classList.toggle('ocultar', carrito.articulos < 1);

  document.querySelector('#eliminarPedido').addEventListener('click', () => {
    carrito.articulos = 0;
    carrito.total = 0;
    carrito.comidas = [];
    document.querySelector('.pedido__contenido').innerHTML =
      '<p>Ñami Ñami añade comida para saborear</p>';
    pintarCarrito();
  });

  document.querySelector('#comprar_desk')?.addEventListener('click', () => {
    if (perfil != null) {
      mostrarAviso('Compra realizada con exito!!', { tipo: 'exito' });
      const hoy = new Date();
      const anio = hoy.getFullYear();
      const mes = String(hoy.getMonth() + 1).padStart(2, '0'); // getMonth() va de 0 a 11
      const dia = String(hoy.getDate()).padStart(2, '0');
      const fechaFormateada = `${anio}-${mes}-${dia}`;
      let comidas = carrito.comidas;
      let total = carrito.total;
      console.log(total);
      let idUsuario = perfil?.getId();
      let id = pedidos.length;
      const orden = crearOrden(id, idUsuario, fechaFormateada, 'Pendiente', total, comidas);

      pedidos.push(orden);
      carrito.comidas = [];
      carrito.total = 0;
      carrito.articulos = 0;
      document.querySelector('.pedido__contenido').innerHTML =
        '<p>Ñami Ñami añade comida para saborear</p>';
      pintarCarrito();
    } else {
      mostrarAviso('Debes crear una cuenta o iniciar sesion!!', { tipo: 'error' });
    }
  });

  if (carrito.articulos > 0) generarItems(document.querySelector('.pedido__contenido'));
  pintarCarrito();
}

export function generarItems(contenedor) {
  contenedor.innerHTML = '';
  carrito.comidas.map((comida) => {
    const item = document.createElement('item-comida');
    item.nombre = comida.nombre;
    item.precio = comida.precio;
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
    setPerfil(nuevoUsuario);
    usuarios.push(nuevoUsuario);
    mostrarAviso('¡Usuario Creado!', { tipo: 'exito' });
    generarPerfil();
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
  form?.addEventListener('submit', (e) => {
    e.preventDefault();

    const campos = [...form.querySelectorAll('form-campo')];
    const todosValidos = campos.every((campo) => campo.validar());

    if (!todosValidos) {
      mostrarAviso('Error: no se han rellenado los campos correctamente.', { tipo: 'error' });
      return;
    }

    const { correo, password } = leerCamposFormulario(form);
    const correoLimpio = correo.trim().toLowerCase();

    const usuarioEncontrado = usuarios.find(
      (usuario) => usuario.getCorreo().trim().toLowerCase() === correoLimpio
    );

    if (!usuarioEncontrado) {
      mostrarAviso('No existe una cuenta registrada con ese correo.', { tipo: 'error' });
      return;
    }

    if (usuarioEncontrado.getPassword() !== password) {
      mostrarAviso('La contraseña no es correcta.', { tipo: 'error' });
      return;
    }

    mostrarAviso('Sesión iniciada correctamente.', { tipo: 'exito' });
    console.log(usuarioEncontrado.getNombre());
    setPerfil(usuarioEncontrado);
    generarInicio();
  });
}

export function generarPerfil() {
  navegarA('perfil');
  const mensajeVacio = document.querySelector('#mensaje_vacio');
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
    setPerfil(null);
    generarInicio();
  });

  dialogBorrar?.querySelector('#no').addEventListener('click', () => {
    dialogBorrar.close();
  });

  if (mensajeVacio) {
    if (pedidos.length > 0) {
      mensajeVacio.remove(); 
    }
  }

  pedidos?.appendChild(generarTickets());
}

export function pintarCarrito() {
  document.querySelector('.compra').classList.toggle('ocultar', carrito.articulos < 1);
  document.querySelector('.final_precio').classList.toggle('mostrar', carrito.articulos > 0);
  const precio = document.querySelector('#precio');
  const precio_desk = document.querySelector('#precio_desk');
  const articulos = document.querySelector('#articulo');
  const articulos_desk = document.querySelector('#articulos_desk');
  precio.textContent = `$ ${carrito.total}`;
  precio_desk.textContent = `$ ${carrito.total}`;
  articulos.textContent = `${carrito.articulos} artículos`;
  articulos_desk.textContent = `${carrito.articulos} artículos`;
}

export function pintarPerfil() {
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

function pintarOpciones() {
  document.querySelector('#opcion-salir-cuenta').classList.toggle('ocultar', perfil != null);
  document.querySelector('#opcion-crear-cuenta').classList.toggle('ocultar', perfil != null);
  document.querySelector('#opcion-iniciar-sesion').classList.toggle('ocultar', perfil != null);
  document.querySelector('#botones_registro').classList.toggle('ocultar', perfil != null);
  document.querySelector('#opcion-perfil').classList.toggle('mostrar', perfil != null);
  document.querySelector('#nav_perfil').classList.toggle('mostrar', perfil != null);
}
