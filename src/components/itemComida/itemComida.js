import styles from './itemComida.css' with { type: 'css' };

const MONEDA = new Intl.NumberFormat('es-MX', {
  style: 'currency',
  currency: 'MXN',
});

const aNumero = (valor, defecto) => {
  if (valor === null || valor === '') return defecto;
  const n = Number(valor);
  return Number.isNaN(n) ? defecto : n;
};

const template = document.createElement('template');
template.innerHTML = /* html */ `
  <div class="item_dato">
    <p class="item_nombre">Hamburguesa Ricky</p>
    <span class="item_precio-unidad">$200 c/u</span>
  </div>
  <div class="item_cantidad">
    <functional-card
      class="btn-menos compacto"
      imagen="/src/assets/svg/minus3.svg"
      aria-label="Disminuir cantidad"
    ></functional-card>
    <p class="item_cantidad-valor">1</p>
    <functional-card
      class="btn-mas compacto"
      imagen="/src/assets/svg/plus.svg"
      aria-label="Aumentar cantidad"
    ></functional-card>
  </div>
  <div class="item_precio">$200</div>`;

class ItemComida extends HTMLElement {
  #iniciado = false;
  #refs = {};

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.adoptedStyleSheets = [styles];
  }

  connectedCallback() {
    if (!this.#iniciado) {
      this.shadowRoot.appendChild(template.content.cloneNode(true));

      const $ = (selector) => this.shadowRoot.querySelector(selector);
      this.#refs = {
        nombre: $('.item_nombre'),
        precioUnidad: $('.item_precio-unidad'),
        cantidad: $('.item_cantidad-valor'),
        total: $('.item_precio'),
        menos: $('.btn-menos'),
        mas: $('.btn-mas'),
      };

      this.#enlazarEventos();
      this.#iniciado = true;
    }

    this.#actualizar();
  }

  /* ---------- Eventos ---------- */

  #enlazarEventos() {
    this.#refs.menos.addEventListener('click', () => this.decrementar());
    this.#refs.mas.addEventListener('click', () => this.incrementar());
  }

  #emitir(nombreEvento) {
    this.dispatchEvent(
      new CustomEvent(nombreEvento, {
        bubbles: true,
        composed: true,
        detail: {
          id: this.identificador,
          nombre: this.nombre,
          precio: this.precio,
          cantidad: this.cantidad,
          total: this.total,
        },
      })
    );
  }

  /* ---------- Acciones públicas ---------- */

  incrementar() {
    if (this.cantidad >= this.maximo) return;
    this.cantidad = this.cantidad + 1;
    this.#emitir('item-sumado');
  }

  decrementar() {
    const nueva = Math.max(this.cantidad - 1, 0);
    this.cantidad = nueva;
    this.#emitir('item-restado');

    if (nueva === 0) this.eliminar();
  }

  eliminar() {
    this.#emitir('item-eliminado');
    this.remove();
  }
  /* ---------- Render ---------- */

  #actualizar() {
    if (!this.#iniciado) return;

    const { nombre, precioUnidad, cantidad, total, menos, mas } = this.#refs;

    nombre.textContent = this.nombre;
    precioUnidad.textContent = `${MONEDA.format(this.precio)} c/u`;
    cantidad.textContent = this.cantidad;
    total.textContent = MONEDA.format(this.total);

    if (this.imagenMenos) menos.setAttribute('imagen', this.imagenMenos);
    if (this.imagenMas) mas.setAttribute('imagen', this.imagenMas);

    mas.classList.toggle('deshabilitado', this.cantidad >= this.maximo);
    mas.setAttribute('aria-disabled', String(this.cantidad >= this.maximo));
  }

  /* ---------- Atributos ---------- */

  static get observedAttributes() {
    return [
      'identificador',
      'nombre',
      'precio',
      'cantidad',
      'minimo',
      'maximo',
      'imagen-menos',
      'imagen-mas',
    ];
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue === newValue) return;
    this.#actualizar();
  }

  /* ---------- Getters y setters ---------- */

  get identificador() {
    return this.getAttribute('identificador') ?? '';
  }

  set identificador(value) {
    this.setAttribute('identificador', value);
  }

  get nombre() {
    return this.getAttribute('nombre') ?? 'Producto';
  }

  set nombre(value) {
    this.setAttribute('nombre', value ?? '');
  }

  get precio() {
    return aNumero(this.getAttribute('precio'), 0);
  }

  set precio(value) {
    this.setAttribute('precio', Math.max(0, aNumero(value, 0)));
  }

  get minimo() {
    return aNumero(this.getAttribute('minimo'), 0);
  }

  set minimo(value) {
    this.setAttribute('minimo', aNumero(value, 0));
  }

  get maximo() {
    return aNumero(this.getAttribute('maximo'), 99);
  }

  set maximo(value) {
    this.setAttribute('maximo', aNumero(value, 99));
  }

  get cantidad() {
    const n = Math.trunc(aNumero(this.getAttribute('cantidad'), 1));
    return Math.min(Math.max(n, this.minimo), this.maximo);
  }

  set cantidad(value) {
    const n = Math.trunc(aNumero(value, 1));
    this.setAttribute('cantidad', Math.min(Math.max(n, this.minimo), this.maximo));
  }

  get imagenMenos() {
    return this.getAttribute('imagen-menos');
  }

  set imagenMenos(value) {
    this.setAttribute('imagen-menos', value);
  }

  get imagenMas() {
    return this.getAttribute('imagen-mas');
  }

  set imagenMas(value) {
    this.setAttribute('imagen-mas', value);
  }

  get total() {
    return this.precio * this.cantidad;
  }
}

customElements.define('item-comida', ItemComida);
