import styles from './comidaItem.css' with { type: 'css' };

const MONEDA_MXN = new Intl.NumberFormat('es-MX', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const template = document.createElement('template');
template.innerHTML = /* html */ `
  <article>
    <img src="" alt="" loading="lazy" />
    <div class="info">
      <div class="cabecera">
        <h3>Comida</h3>
        <span class="categoria"></span>
      </div>
      <p class="desc"></p>
    </div>
    <div class="meta">
      <strong class="precio">$0.00 MXN</strong>
      <span class="stock">Stock: 0</span>
    </div>
    <div class="acciones">
      <button type="button" class="btn editar">Editar</button>
      <button type="button" class="btn borrar">Borrar</button>
    </div>
  </article>`;

class ComidaItem extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.adoptedStyleSheets = [styles];
  }

  connectedCallback() {
    if (this.shadowRoot.childElementCount === 0) {
      const html = template.content.cloneNode(true);
      this.shadowRoot.appendChild(html);

      this.shadowRoot.querySelector('.editar').addEventListener('click', () => {
        this.#emitir('editar-comida');
      });
      this.shadowRoot.querySelector('.borrar').addEventListener('click', () => {
        this.#emitir('borrar-comida');
      });
    }

    this.#render();
  }

  static get observedAttributes() {
    return ['nombre', 'descripcion', 'categoria', 'precio', 'stock', 'imagen'];
  }

  attributeChangedCallback() {
    if (this.shadowRoot.childElementCount > 0) this.#render();
  }

  #render() {
    const nombre = this.getAttribute('nombre') ?? 'Comida';
    const descripcion = this.getAttribute('descripcion') ?? '';
    const categoria = this.getAttribute('categoria') ?? '';
    const precio = Number(this.getAttribute('precio')) || 0;
    const stock = Number(this.getAttribute('stock')) || 0;
    const imagen =
      this.getAttribute('imagen') || '/src/assets/img/categoriaPizza.jpg';

    this.shadowRoot.querySelector('h3').textContent = nombre;
    this.shadowRoot.querySelector('.categoria').textContent = categoria;
    this.shadowRoot.querySelector('.desc').textContent = descripcion;
    this.shadowRoot.querySelector('.precio').textContent =
      `$${MONEDA_MXN.format(precio)} MXN`;

    const badgeStock = this.shadowRoot.querySelector('.stock');
    badgeStock.classList.toggle('agotado', stock <= 0);
    badgeStock.textContent = stock <= 0 ? 'Agotado (0)' : `Stock: ${stock}`;

    const img = this.shadowRoot.querySelector('img');
    img.src = imagen;
    img.alt = nombre;

    this.shadowRoot.querySelector('.editar').setAttribute('aria-label', `Editar ${nombre}`);
    this.shadowRoot.querySelector('.borrar').setAttribute('aria-label', `Borrar ${nombre}`);
  }

  #emitir(nombreEvento) {
    this.dispatchEvent(
      new CustomEvent(nombreEvento, {
        detail: { id: this.getAttribute('id-comida') },
        bubbles: true,
        composed: true,
      })
    );
  }

  set idComida(value) {
    this.setAttribute('id-comida', value);
  }

  set nombre(value) {
    this.setAttribute('nombre', value);
  }

  set descripcion(value) {
    this.setAttribute('descripcion', value);
  }

  set categoria(value) {
    this.setAttribute('categoria', value);
  }

  set precio(value) {
    this.setAttribute('precio', value);
  }

  set stock(value) {
    this.setAttribute('stock', value);
  }

  set imagen(value) {
    this.setAttribute('imagen', value);
  }
}

customElements.define('comida-item', ComidaItem);