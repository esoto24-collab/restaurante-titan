import {
  IMAGEN_POR_CATEGORIA,
  actualizarComidaCatalogo,
  agregarComidaCatalogo,
  comidas,
  eliminarComidaCatalogo,
  obtenerEstadisticas,
} from './estado.js';
import { mostrarAviso } from './helpers.js';
import { apiProbarDdl } from './api.js';

const CATEGORIAS_COMIDA = ['Pizza', 'Hamburguesa', 'Sushi', 'Papas', 'Boneless', 'Alitas'];

const MONEDA_MXN = new Intl.NumberFormat('es-MX', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function plantillaEstadisticas() {
  const opcionesCat = CATEGORIAS_COMIDA.map((cat) => `<option value="${cat}">${cat}</option>`).join(
    ''
  );

  return /* html */ `
    <dialog class="confirmacion" id="borrar_comida" aria-labelledby="titulo_borrar_comida">
      <h3 id="titulo_borrar_comida">¿Quieres borrar <span id="nombre_borrar_comida"></span>?</h3>
      <div>
        <button type="button" id="si_borrar_comida">Sí</button>
        <button type="button" id="no_borrar_comida">No</button>
      </div>
    </dialog>
    <dialog class="confirmacion" id="confirmar_modificacion_comida" aria-labelledby="titulo_confirmar_modificacion">
      <h3 id="titulo_confirmar_modificacion"></h3>
      <div>
        <button type="button" id="si_confirmar_modificacion">Sí</button>
        <button type="button" id="no_confirmar_modificacion">No</button>
      </div>
    </dialog>
    <section class="estadisticas__encabezado">
      <div class="informacion">
        <h1>Estadísticas</h1>
        <em>Resumen de operaciones y catálogo de comidas</em>
      </div>
    </section>

    <section class="estadisticas__metricas" aria-label="Métricas generales">
      <article class="metrica-card metrica-card--comidas">
        <span class="metrica-card__etiqueta">Comidas</span>
        <strong class="metrica-card__valor" id="stat_comidas">0</strong>
      </article>
      <article class="metrica-card metrica-card--pedidos">
        <span class="metrica-card__etiqueta">Pedidos</span>
        <strong class="metrica-card__valor" id="stat_pedidos">0</strong>
      </article>
      <article class="metrica-card metrica-card--usuarios">
        <span class="metrica-card__etiqueta">Usuarios</span>
        <strong class="metrica-card__valor" id="stat_usuarios">0</strong>
      </article>
      <article class="metrica-card metrica-card--ganancias">
        <span class="metrica-card__etiqueta">Ganancias</span>
        <strong class="metrica-card__valor" id="stat_ganancias">$0.00 MXN</strong>
      </article>
    </section>

    <section class="estadisticas__catalogo" aria-label="Gestión de comidas">
      <div class="estadisticas__barra">
        <div class="estadisticas__buscador">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
            <circle cx="11" cy="11" r="7"></circle>
            <path d="m20 20-3.5-3.5"></path>
          </svg>
          <input
            type="search"
            id="buscar_comida_stats"
            placeholder="Buscar comida por nombre o categoría..."
            aria-label="Buscar comida"
            autocomplete="off"
          />
        </div>


        <div class="estadisticas__acciones">
          <button
            type="button"
            id="btn_agregar_comida"
            class="btn-cuadro btn-cuadro--amarillo"
            aria-label="Añadir nueva comida"
            title="Añadir comida"
          >
            <img src="src/assets/svg/plus.svg" alt="" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div id="lista_comidas_stats" class="estadisticas__lista"></div>
      <div style="margin-top: 2rem;">
        <h2>Bitácora de cambios (Trigger)</h2>
        <ul id="lista_bitacora_stats"></ul>
      </div>

      <div style="margin-top: 1.5rem;">
        <h2>Prueba de seguridad (Bloqueo DDL)</h2>
        <button type="button" id="btn_probar_ddl">Intentar CREATE TABLE como titan_app</button>
        <p id="resultado_prueba_ddl"></p>
      </div>
    </section>

    <dialog id="dialog_agregar_comida" class="formulario_flotante dialog-comida" aria-labelledby="titulo_agregar_comida">
      <div class="dialog-comida__header">
        <h2 id="titulo_agregar_comida">Nueva Comida</h2>
        <button type="button" id="cerrar_dialog_comida" class="btn-cerrar-dialog" aria-label="Cerrar modal">✕</button>
      </div>

      <form id="form_agregar_comida" novalidate>
        <div class="campo-modal">
          <label for="comida_nombre">Nombre</label>
          <input
            type="text"
            id="comida_nombre"
            name="nombre"
            required
            minlength="2"
            maxlength="80"
            placeholder="Ej. Pizza Titán Suprema"
          />
        </div>

        <div class="campo-modal">
          <label for="comida_descripcion">Descripción</label>
          <textarea
            id="comida_descripcion"
            name="descripcion"
            required
            minlength="5"
            maxlength="240"
            rows="3"
            placeholder="Describe los ingredientes y preparación..."
          ></textarea>
        </div>

        <div class="campos-fila">
          <div class="campo-modal">
            <label for="comida_precio">Precio (MXN)</label>
            <input
              type="number"
              id="comida_precio"
              name="precio"
              required
              min="1"
              step="0.01"
              placeholder="195"
            />
          </div>

          <div class="campo-modal">
            <label for="comida_stock">Stock</label>
            <input
              type="number"
              id="comida_stock"
              name="stock"
              required
              min="0"
              step="1"
              value="10"
              placeholder="10"
            />
          </div>
        </div>

        <div class="campo-modal">
          <label for="comida_categoria">Categoría</label>
          <select id="comida_categoria" name="categoria" required>
            ${opcionesCat}
          </select>
        </div>

        <div class="campo-modal">
          <label for="comida_imagen_url">Imagen (URL o ruta)</label>
          <input
            type="text"
            id="comida_imagen_url"
            name="imagenUrl"
            placeholder="https://... o src/assets/img/categoriaPizza.jpg"
          />
          <label class="campo-modal__archivo-label" for="comida_imagen_archivo">
            O subir archivo de imagen
          </label>
          <input
            type="file"
            id="comida_imagen_archivo"
            name="imagenArchivo"
            accept="image/*"
          />
          <div class="campo-modal__preview">
            <img
              id="comida_imagen_preview"
              src="src/assets/img/categoriaPizza.jpg"
              alt="Vista previa de la comida"
            />
            <span>Vista previa</span>
          </div>
        </div>

        <p id="error_agregar_comida" class="modal-error" role="alert" hidden></p>

        <div class="opciones">
          <button type="submit" id="guardar_comida">Guardar comida</button>
          <button type="button" id="cancelar_comida" class="btn-secundario">Cancelar</button>
        </div>
      </form>
    </dialog>
  `;
}

export function inicializarEstadisticas(main) {
  if (!main) return;

  const statComidas = main.querySelector('#stat_comidas');
  const statPedidos = main.querySelector('#stat_pedidos');
  const statUsuarios = main.querySelector('#stat_usuarios');
  const statGanancias = main.querySelector('#stat_ganancias');
  const dialogBorrar = main.querySelector('#borrar_comida');
  const nombreBorrar = main.querySelector('#nombre_borrar_comida');
  const dialogConfirmarMod = main.querySelector('#confirmar_modificacion_comida');
  const tituloConfirmarMod = main.querySelector('#titulo_confirmar_modificacion');
  const inputBuscar = main.querySelector('#buscar_comida_stats');
  const btnFiltro = main.querySelector('#btn_filtro_stats');
  const menuFiltro = main.querySelector('#menu_filtro_stats');
  const selectCategoria = main.querySelector('#filtro_categoria_stats');
  const selectOrden = main.querySelector('#orden_comida_stats');
  const listaComidas = main.querySelector('#lista_comidas_stats');

  const btnAgregar = main.querySelector('#btn_agregar_comida');
  const dialog = main.querySelector('#dialog_agregar_comida');
  const tituloDialog = main.querySelector('#titulo_agregar_comida'); // NUEVO
  const btnGuardar = main.querySelector('#guardar_comida'); // NUEVO
  const btnCerrarDialog = main.querySelector('#cerrar_dialog_comida');
  const btnCancelar = main.querySelector('#cancelar_comida');
  const form = main.querySelector('#form_agregar_comida');
  const errorBox = main.querySelector('#error_agregar_comida');

  const inputNombre = main.querySelector('#comida_nombre');
  const inputDescripcion = main.querySelector('#comida_descripcion');
  const inputPrecio = main.querySelector('#comida_precio');
  const inputStock = main.querySelector('#comida_stock');
  const selectNuevaCategoria = main.querySelector('#comida_categoria');
  const inputImagenUrl = main.querySelector('#comida_imagen_url');
  const inputImagenArchivo = main.querySelector('#comida_imagen_archivo');
  const imgPreview = main.querySelector('#comida_imagen_preview');
  const listaBitacora = main.querySelector('#lista_bitacora_stats');
  const btnProbarDdl = main.querySelector('#btn_probar_ddl');
  const resultadoDdl = main.querySelector('#resultado_prueba_ddl');

  let imagenArchivoDataUrl = '';
  let idEditando = null;
  let idBorrando = null;
  let accionPendienteMod = null;

  async function actualizarMetricas() {
    try {
      const { estadisticas, bitacora } = await obtenerEstadisticas();
      const { totalComidas, totalPedidos, totalUsuarios, totalGanancias } = estadisticas;

      if (statComidas) statComidas.textContent = String(totalComidas);
      if (statPedidos) statPedidos.textContent = String(totalPedidos);
      if (statUsuarios) statUsuarios.textContent = String(totalUsuarios);
      if (statGanancias) statGanancias.textContent = `$${MONEDA_MXN.format(totalGanancias)} MXN`;

      if (listaBitacora) {
        listaBitacora.innerHTML = bitacora.length
          ? bitacora.map((reg) => `<li>[${reg.fecha}] ${reg.mensaje}</li>`).join('')
          : '<li>Sin movimientos registrados aún.</li>';
      }
    } catch {
      
    }
  }

  btnProbarDdl?.addEventListener('click', async () => {
    try {
      const res = await apiProbarDdl();
      const prueba = res.pruebaDdl;
      if (resultadoDdl) {
        resultadoDdl.textContent = prueba.bloqueado
          ? `Bloqueado correctamente (${prueba.codigo}): ${prueba.mensaje}`
          : prueba.mensaje;
      }
    } catch (err) {
      if (resultadoDdl) {
        resultadoDdl.textContent = err.message || 'Error al ejecutar la prueba DDL.';
      }
    }
  });

  function obtenerComidasFiltradas() {
    const termino = (inputBuscar?.value ?? '').trim().toLowerCase();
    const categoriaFiltro = selectCategoria?.value ?? 'Todas';
    const orden = selectOrden?.value ?? 'reciente';

    let resultado = comidas.filter((item) => {
      const nombre = item.getNombre().toLowerCase();
      const categoria = item.getIdCategoriasComida().toLowerCase();
      const descripcion = item.getDescripcion().toLowerCase();

      const coincideBusqueda =
        !termino ||
        nombre.includes(termino) ||
        categoria.includes(termino) ||
        descripcion.includes(termino);

      const coincideCategoria =
        categoriaFiltro === 'Todas' || item.getIdCategoriasComida() === categoriaFiltro;

      return coincideBusqueda && coincideCategoria;
    });

    if (orden === 'nombre-asc') {
      resultado = [...resultado].sort((a, b) => a.getNombre().localeCompare(b.getNombre(), 'es'));
    } else if (orden === 'precio-asc') {
      resultado = [...resultado].sort((a, b) => a.getPrecio() - b.getPrecio());
    } else if (orden === 'precio-desc') {
      resultado = [...resultado].sort((a, b) => b.getPrecio() - a.getPrecio());
    } else if (orden === 'stock-asc') {
      resultado = [...resultado].sort((a, b) => a.getStock() - b.getStock());
    }

    return resultado;
  }

  function renderizarLista() {
    if (!listaComidas) return;
    const items = obtenerComidasFiltradas();
    listaComidas.innerHTML = '';

    if (items.length === 0) {
      const vacio = document.createElement('p');
      vacio.className = 'estadisticas__vacio';
      vacio.textContent = 'No se encontraron comidas con los filtros actuales.';
      listaComidas.appendChild(vacio);
      return;
    }

    const fragment = document.createDocumentFragment();
    for (const comida of items) {
      const item = document.createElement('comida-item');
      item.idComida = comida.getId();
      item.nombre = comida.getNombre();
      item.descripcion = comida.getDescripcion();
      item.categoria = comida.getIdCategoriasComida();
      item.precio = comida.getPrecio();
      item.stock = comida.getStock();
      item.imagen = comida.getImagen() ?? '';
      fragment.appendChild(item);
    }

    listaComidas.appendChild(fragment);
  }

  function actualizarPreview() {
    if (!imgPreview) return;
    const urlEscrita = inputImagenUrl?.value.trim();
    const categoriaSel = selectNuevaCategoria?.value ?? 'Pizza';
    const fallback = IMAGEN_POR_CATEGORIA[categoriaSel] || 'src/assets/img/categoriaPizza.jpg';
    imgPreview.src = imagenArchivoDataUrl || urlEscrita || fallback;
  }

  function limpiarErrorModal() {
    if (!errorBox) return;
    errorBox.textContent = '';
    errorBox.hidden = true;
  }

  function mostrarErrorModal(msg) {
    mostrarAviso(msg, { tipo: 'error' });
    if (!errorBox) return;
    errorBox.textContent = '';
    errorBox.hidden = true;
  }

  // NUEVO: cambia textos del modal según el modo
  function aplicarModoModal() {
    const editando = idEditando !== null;
    if (tituloDialog) tituloDialog.textContent = editando ? 'Editar Comida' : 'Nueva Comida';
    if (btnGuardar) btnGuardar.textContent = editando ? 'Guardar cambios' : 'Guardar comida';
  }

  inputBuscar?.addEventListener('input', renderizarLista);
  selectCategoria?.addEventListener('change', renderizarLista);
  selectOrden?.addEventListener('change', renderizarLista);

  btnFiltro?.addEventListener('click', (e) => {
    e.stopPropagation();
    const oculto = menuFiltro?.classList.toggle('ocultar');
    btnFiltro.setAttribute('aria-expanded', String(!oculto));
  });

  menuFiltro?.addEventListener('click', (e) => {
    e.stopPropagation();
  });

  const cerrarPopover = () => {
    if (menuFiltro && !menuFiltro.classList.contains('ocultar')) {
      menuFiltro.classList.add('ocultar');
      btnFiltro?.setAttribute('aria-expanded', 'false');
    }
  };
  document.addEventListener('click', cerrarPopover, { signal: main._estadisticasAbort?.signal });

  btnAgregar?.addEventListener('click', () => {
    idEditando = null; // modo agregar
    aplicarModoModal();
    form?.reset();
    imagenArchivoDataUrl = '';
    if (inputStock) inputStock.value = '10';
    limpiarErrorModal();
    actualizarPreview();
    dialog?.showModal();
    inputNombre?.focus();
  });

  // NUEVO: el evento burbujea desde <comida-item> hasta la lista
  listaComidas?.addEventListener('editar-comida', (e) => {
    const comida = comidas.find((c) => String(c.getId()) === String(e.detail.id));
    if (!comida) return;

    idEditando = comida.getId();
    aplicarModoModal();
    form?.reset();
    limpiarErrorModal();

    inputNombre.value = comida.getNombre();
    inputDescripcion.value = comida.getDescripcion();
    inputPrecio.value = comida.getPrecio();
    inputStock.value = comida.getStock();
    selectNuevaCategoria.value = comida.getIdCategoriasComida();

    // Un input type="file" no se puede rellenar por código:
    // si la imagen es un data URL se conserva en memoria; si no, va al campo URL.
    const imagen = comida.getImagen() ?? '';
    if (imagen.startsWith('data:')) {
      imagenArchivoDataUrl = imagen;
      inputImagenUrl.value = '';
    } else {
      imagenArchivoDataUrl = '';
      inputImagenUrl.value = imagen;
    }

    actualizarPreview();
    dialog?.showModal();
    inputNombre?.focus();
  });

  const cerrarModal = () => {
    limpiarErrorModal();
    idEditando = null;
    dialog?.close();
  };

  function pedirConfirmacionModificacion(mensaje, alConfirmar) {
    if (!dialogConfirmarMod) {
      alConfirmar();
      return;
    }
    if (tituloConfirmarMod) tituloConfirmarMod.textContent = mensaje;
    accionPendienteMod = alConfirmar;
    dialogConfirmarMod.showModal();
  }

  dialogConfirmarMod?.querySelector('#si_confirmar_modificacion')?.addEventListener('click', async () => {
    const accion = accionPendienteMod;
    accionPendienteMod = null;
    dialogConfirmarMod.close();
    if (accion) await accion();
  });

  dialogConfirmarMod?.querySelector('#no_confirmar_modificacion')?.addEventListener('click', () => {
    accionPendienteMod = null;
    dialogConfirmarMod.close();
  });

  function intentarCancelarModal() {
    if (idEditando !== null) {
      const nombreActual = inputNombre?.value.trim() || 'esta comida';
      pedirConfirmacionModificacion(
        `¿Quieres cancelar la modificación de "${nombreActual}"?`,
        cerrarModal
      );
      return;
    }
    cerrarModal();
  }

  dialog?.addEventListener('cancel', (e) => {
    if (idEditando !== null) {
      e.preventDefault();
      intentarCancelarModal();
    }
  });

  listaComidas?.addEventListener('borrar-comida', (e) => {
    const comida = comidas.find((c) => String(c.getId()) === String(e.detail.id));
    if (!comida) return;

    idBorrando = comida.getId();
    if (nombreBorrar) nombreBorrar.textContent = `"${comida.getNombre()}"`;
    dialogBorrar?.showModal();
  });

  dialogBorrar?.querySelector('#si_borrar_comida')?.addEventListener('click', async () => {
    const comida = comidas.find((c) => String(c.getId()) === String(idBorrando));
    const nombre = comida?.getNombre() ?? '';

    if (idBorrando !== null) {
      try {
        await eliminarComidaCatalogo(idBorrando);
        await actualizarMetricas();
        renderizarLista();
        mostrarAviso(`Se eliminó "${nombre}" del menú.`, { tipo: 'exito' });
      } catch (err) {
        mostrarAviso(err.message || 'No se pudo eliminar la comida.', { tipo: 'error' });
      }
    }

    idBorrando = null;
    dialogBorrar.close();
  });

  dialogBorrar?.querySelector('#no_borrar_comida')?.addEventListener('click', () => {
    idBorrando = null;
    dialogBorrar.close();
  });

  btnCerrarDialog?.addEventListener('click', intentarCancelarModal);
  btnCancelar?.addEventListener('click', intentarCancelarModal);

  selectNuevaCategoria?.addEventListener('change', actualizarPreview);
  inputImagenUrl?.addEventListener('input', () => {
    if (inputImagenUrl.value.trim()) {
      imagenArchivoDataUrl = '';
      if (inputImagenArchivo) inputImagenArchivo.value = '';
    }
    actualizarPreview();
  });

  inputImagenArchivo?.addEventListener('change', () => {
    const archivo = inputImagenArchivo.files?.[0];
    if (!archivo) {
      imagenArchivoDataUrl = '';
      actualizarPreview();
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      imagenArchivoDataUrl = typeof reader.result === 'string' ? reader.result : '';
      actualizarPreview();
    };
    reader.readAsDataURL(archivo);
  });

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    limpiarErrorModal();

    const nombre = inputNombre?.value.trim() ?? '';
    const descripcion = inputDescripcion?.value.trim() ?? '';
    const precio = Number(inputPrecio?.value);
    const stock = Number(inputStock?.value);
    const categoria = selectNuevaCategoria?.value ?? 'Pizza';
    const imagen =
      imagenArchivoDataUrl ||
      inputImagenUrl?.value.trim() ||
      IMAGEN_POR_CATEGORIA[categoria] ||
      'src/assets/img/categoriaPizza.jpg';

    if (nombre.length < 2) {
      mostrarErrorModal('Ingresa un nombre válido de al menos 2 caracteres.');
      inputNombre?.focus();
      return;
    }

    if (descripcion.length < 5) {
      mostrarErrorModal('Ingresa una descripción de al menos 5 caracteres.');
      inputDescripcion?.focus();
      return;
    }

    if (!Number.isFinite(precio) || precio <= 0) {
      mostrarErrorModal('El precio debe ser un número mayor a 0.');
      inputPrecio?.focus();
      return;
    }

    if (!Number.isInteger(stock) || stock < 0) {
      mostrarErrorModal('El stock debe ser un número entero mayor o igual a 0.');
      inputStock?.focus();
      return;
    }

    const datos = { nombre, descripcion, precio, categoria, stock, imagen };
    const editando = idEditando !== null;

    const guardarComida = async () => {
      try {
        if (editando) {
          await actualizarComidaCatalogo(idEditando, datos);
        } else {
          await agregarComidaCatalogo(datos);
        }

        cerrarModal(); // también pone idEditando = null
        await actualizarMetricas();
        renderizarLista();
        mostrarAviso(editando ? `Se actualizó "${nombre}".` : `Se añadió "${nombre}" al menú.`, {
          tipo: 'exito',
        });
      } catch (err) {
        mostrarErrorModal(err.message || 'No se pudo guardar la comida.');
      }
    };

    if (editando) {
      pedirConfirmacionModificacion(`¿Quieres guardar los cambios en "${nombre}"?`, guardarComida);
      return;
    }

    await guardarComida();
  });

  actualizarMetricas();
  renderizarLista();
}
