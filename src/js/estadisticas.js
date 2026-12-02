import {
  IMAGEN_POR_CATEGORIA,
  agregarComidaCatalogo,
  comidas,
  obtenerEstadisticas,
} from './estado.js';
import { mostrarAviso } from './helpers.js';

const CATEGORIAS_COMIDA = ['Pizza', 'Hamburguesa', 'Sushi', 'Papas', 'Boneless', 'Alitas'];

const MONEDA_MXN = new Intl.NumberFormat('es-MX', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function plantillaEstadisticas() {
  const opcionesCat = CATEGORIAS_COMIDA.map(
    (cat) => `<option value="${cat}">${cat}</option>`
  ).join('');

  return /* html */ `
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
        <span class="metrica-card__detalle">Platillos registrados</span>
      </article>
      <article class="metrica-card metrica-card--pedidos">
        <span class="metrica-card__etiqueta">Pedidos</span>
        <strong class="metrica-card__valor" id="stat_pedidos">0</strong>
        <span class="metrica-card__detalle">Órdenes totales</span>
      </article>
      <article class="metrica-card metrica-card--usuarios">
        <span class="metrica-card__etiqueta">Usuarios</span>
        <strong class="metrica-card__valor" id="stat_usuarios">0</strong>
        <span class="metrica-card__detalle">Cuentas activas</span>
      </article>
      <article class="metrica-card metrica-card--ganancias">
        <span class="metrica-card__etiqueta">Ganancias</span>
        <strong class="metrica-card__valor" id="stat_ganancias">$0.00 MXN</strong>
        <span class="metrica-card__detalle">Suma de pedidos</span>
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
          <div class="filtro-popover-wrap">
            <button
              type="button"
              id="btn_filtro_stats"
              class="btn-cuadro"
              aria-haspopup="true"
              aria-expanded="false"
              aria-label="Filtrar y ordenar comidas"
              title="Filtrar y ordenar"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
                <path d="M3 6h18M7 12h10M10 18h4"></path>
              </svg>
            </button>
            <div id="menu_filtro_stats" class="filtro-popover ocultar" role="menu">
              <label for="filtro_categoria_stats">Categoría</label>
              <select id="filtro_categoria_stats">
                <option value="Todas">Todas</option>
                ${opcionesCat}
              </select>
              <label for="orden_comida_stats">Ordenar por</label>
              <select id="orden_comida_stats">
                <option value="reciente">Original</option>
                <option value="nombre-asc">Nombre (A - Z)</option>
                <option value="precio-asc">Precio: menor a mayor</option>
                <option value="precio-desc">Precio: mayor a menor</option>
                <option value="stock-asc">Stock: menor a mayor</option>
              </select>
            </div>
          </div>

          <button
            type="button"
            id="btn_agregar_comida"
            class="btn-cuadro btn-cuadro--amarillo"
            aria-label="Añadir nueva comida"
            title="Añadir comida"
          >
            <img src="/src/assets/svg/plus.svg" alt="" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div id="lista_comidas_stats" class="estadisticas__lista"></div>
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
            placeholder="https://... o /src/assets/img/categoriaPizza.jpg"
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
              src="/src/assets/img/categoriaPizza.jpg"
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

  const inputBuscar = main.querySelector('#buscar_comida_stats');
  const btnFiltro = main.querySelector('#btn_filtro_stats');
  const menuFiltro = main.querySelector('#menu_filtro_stats');
  const selectCategoria = main.querySelector('#filtro_categoria_stats');
  const selectOrden = main.querySelector('#orden_comida_stats');
  const listaComidas = main.querySelector('#lista_comidas_stats');

  const btnAgregar = main.querySelector('#btn_agregar_comida');
  const dialog = main.querySelector('#dialog_agregar_comida');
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

  let imagenArchivoDataUrl = '';

  function actualizarMetricas() {
    const { totalComidas, totalPedidos, totalUsuarios, totalGanancias } = obtenerEstadisticas();
    if (statComidas) statComidas.textContent = String(totalComidas);
    if (statPedidos) statPedidos.textContent = String(totalPedidos);
    if (statUsuarios) statUsuarios.textContent = String(totalUsuarios);
    if (statGanancias) statGanancias.textContent = `$${MONEDA_MXN.format(totalGanancias)} MXN`;
  }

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
      const card = document.createElement('article');
      card.className = 'stat-comida-item';

      const img = document.createElement('img');
      img.className = 'stat-comida-item__img';
      img.src = comida.getImagen() || '/src/assets/img/categoriaPizza.jpg';
      img.alt = comida.getNombre();
      img.loading = 'lazy';

      const info = document.createElement('div');
      info.className = 'stat-comida-item__info';

      const cabecera = document.createElement('div');
      cabecera.className = 'stat-comida-item__cabecera';

      const titulo = document.createElement('h3');
      titulo.textContent = comida.getNombre();

      const badgeCategoria = document.createElement('span');
      badgeCategoria.className = 'stat-comida-item__categoria';
      badgeCategoria.textContent = comida.getIdCategoriasComida();

      cabecera.append(titulo, badgeCategoria);

      const desc = document.createElement('p');
      desc.className = 'stat-comida-item__desc';
      desc.textContent = comida.getDescripcion();

      info.append(cabecera, desc);

      const meta = document.createElement('div');
      meta.className = 'stat-comida-item__meta';

      const precio = document.createElement('strong');
      precio.className = 'stat-comida-item__precio';
      precio.textContent = `$${MONEDA_MXN.format(comida.getPrecio())} MXN`;

      const stock = comida.getStock();
      const badgeStock = document.createElement('span');
      badgeStock.className =
        stock <= 0 ? 'stat-comida-item__stock agotado' : 'stat-comida-item__stock';
      badgeStock.textContent = stock <= 0 ? 'Agotado (0)' : `Stock: ${stock}`;

      meta.append(precio, badgeStock);

      card.append(img, info, meta);
      fragment.appendChild(card);
    }

    listaComidas.appendChild(fragment);
  }

  function actualizarPreview() {
    if (!imgPreview) return;
    const urlEscrita = inputImagenUrl?.value.trim();
    const categoriaSel = selectNuevaCategoria?.value ?? 'Pizza';
    const fallback = IMAGEN_POR_CATEGORIA[categoriaSel] || '/src/assets/img/categoriaPizza.jpg';
    imgPreview.src = imagenArchivoDataUrl || urlEscrita || fallback;
  }

  function limpiarErrorModal() {
    if (!errorBox) return;
    errorBox.textContent = '';
    errorBox.hidden = true;
  }

  function mostrarErrorModal(msg) {
    if (!errorBox) return;
    errorBox.textContent = msg;
    errorBox.hidden = false;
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
    form?.reset();
    imagenArchivoDataUrl = '';
    if (inputStock) inputStock.value = '10';
    limpiarErrorModal();
    actualizarPreview();
    dialog?.showModal();
    inputNombre?.focus();
  });

  const cerrarModal = () => {
    limpiarErrorModal();
    dialog?.close();
  };

  btnCerrarDialog?.addEventListener('click', cerrarModal);
  btnCancelar?.addEventListener('click', cerrarModal);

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

  form?.addEventListener('submit', (e) => {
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
      '/src/assets/img/categoriaPizza.jpg';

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

    agregarComidaCatalogo({
      nombre,
      descripcion,
      precio,
      categoria,
      stock,
      imagen,
    });

    cerrarModal();
    actualizarMetricas();
    renderizarLista();
    mostrarAviso(`Se añadió "${nombre}" al menú.`, { tipo: 'exito' });
  });

  actualizarMetricas();
  renderizarLista();
}
