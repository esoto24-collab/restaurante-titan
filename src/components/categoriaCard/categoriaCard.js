import styles from './categoriaCard.css' with { type: 'css' };

const template = document.createElement('template');
template.innerHTML = /* html */ `
    <img src="" alt="" />
    <div>
      <h4>Categoría</h4>
      <p></p>
      <span>0 disponibles</span>
    </div>`;

class CategoriaCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.adoptedStyleSheets = [styles];
  }

  connectedCallback() {
    if (this.shadowRoot.childElementCount === 0) {
      const html = template.content.cloneNode(true);
      this.shadowRoot.appendChild(html);
    }

    if (!this.hasAttribute('tabindex')) {
      this.setAttribute('tabindex', '0');
    }
    if (!this.hasAttribute('role')) {
      this.setAttribute('role', 'button');
    }

    const nombre = this.getAttribute('nombre') ?? 'Categoría';
    const descripcion = this.getAttribute('descripcion') ?? '';
    const disponibles = this.getAttribute('disponibles') ?? '0';
    const imagen = this.getAttribute('imagen') ?? '/src/assets/img/categoriaPizza.jpg';

    this.shadowRoot.querySelector('h4').textContent = nombre;
    this.shadowRoot.querySelector('p').textContent = descripcion;
    this.shadowRoot.querySelector('span').textContent = `${disponibles} disponibles`;

    const img = this.shadowRoot.querySelector('img');
    img.src = imagen;
    img.alt = `Categoría ${nombre}`;

    this.setAttribute('aria-label', `Ver categoría ${nombre} (${disponibles} disponibles)`);

    if (!this._tecladoEnlazado) {
      this._tecladoEnlazado = true;
      this.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.click();
        }
      });
    }
  }

  static get observedAttributes() {
    return [''];
  }

  set nombre(value) {
    this.setAttribute('nombre', value);
  }

  set descripcion(value) {
    this.setAttribute('descripcion', value);
  }

  set disponibles(value) {
    this.setAttribute('disponibles', value);
  }

  set imagen(value) {
    this.setAttribute('imagen', value);
  }
}

customElements.define('categoria-card', CategoriaCard);
