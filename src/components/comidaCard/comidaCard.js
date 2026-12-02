import styles from './comidaCard.css' with { type: 'css' };

const template = document.createElement('template');
template.innerHTML = /* html */ `
    <img class="comida__imagen" src="" alt="" />
    <div class="comida__informacion">
        <h3>Comida</h3>
        <p></p>
        <hr>
        <div>
            <strong>$0 MXN</strong>
            <button type="button" id="add">Añadir</button>
        </div>
    </div>
    `;

class ComidaCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.adoptedStyleSheets = [styles];
  }

  connectedCallback() {
    if (this.shadowRoot.childElementCount === 0) {
      const html = template.content.cloneNode(true);
      this.shadowRoot.appendChild(html);
      this.enlazarEventos();
    }

    const nombre = this.getAttribute('nombre') ?? 'Comida';
    const descripcion = this.getAttribute('descripcion') ?? '';
    const precio = this.getAttribute('precio') ?? '0';
    const imagen = this.getAttribute('imagen') ?? '/src/assets/img/categoriaPizza.jpg';
    const stock = Number(this.getAttribute('stock') ?? '1');

    this.shadowRoot.querySelector('h3').textContent = nombre;
    this.shadowRoot.querySelector('p').textContent = descripcion;
    this.shadowRoot.querySelector('strong').textContent = `$${precio} MXN`;

    const img = this.shadowRoot.querySelector('img');
    img.src = imagen;
    img.alt = `Platillo ${nombre}`;

    const btn = this.shadowRoot.querySelector('#add');
    if (Number.isFinite(stock) && stock <= 0) {
      btn.disabled = true;
      btn.textContent = 'Agotado';
      btn.setAttribute('aria-label', `${nombre} agotado`);
    } else {
      btn.disabled = false;
      btn.textContent = 'Añadir';
      btn.setAttribute('aria-label', `Añadir ${nombre} al pedido`);
    }
  }

  enlazarEventos() {
    const editar = this.shadowRoot.querySelector('#add');

    editar.addEventListener('click', () => {
      const evento = new CustomEvent('add-producto', {
        detail: {
          nombre: this.nombre,
          precio: this.precio,
        },
        bubbles: true,
        cancelable: true,
        composed: true,
      });

      this.dispatchEvent(evento);
    });
  }

  static get observedAttributes() {
    return ['nombre', 'descripcion', 'precio', 'imagen', 'stock'];
  }

  get nombre() {
    return this.getAttribute('nombre');
  }

  set nombre(value) {
    this.setAttribute('nombre', value);
  }

  set descripcion(value) {
    this.setAttribute('descripcion', value);
  }

  get precio() {
    return this.getAttribute('precio');
  }

  set precio(value) {
    this.setAttribute('precio', value);
  }

  set imagen(value) {
    this.setAttribute('imagen', value);
  }

  get stock() {
    return this.getAttribute('stock');
  }

  set stock(value) {
    this.setAttribute('stock', value);
  }
}

customElements.define('comida-card', ComidaCard);
