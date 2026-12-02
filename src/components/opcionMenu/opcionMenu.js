import styles from './opcionMenu.css' with { type: 'css' };

const template = document.createElement('template');
template.innerHTML = /* html */ `
    <button type="button" class="opcion-btn">
      <img src="/src/assets/svg/log-in.svg" alt="" aria-hidden="true" />
      <p>Iniciar Sesión</p>
    </button>
    `;

class OpcionMenu extends HTMLElement {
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
    this.#render();
  }

  static get observedAttributes() {
    return ['texto', 'imagen'];
  }

  set texto(value) {
    this.setAttribute('texto', value);
  }

  set imagen(value) {
    this.setAttribute('imagen', value);
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue !== newValue) {
      this.#render();
    }
  }

  #render() {
    const img = this.shadowRoot?.querySelector('img');
    const p = this.shadowRoot?.querySelector('p');
    if (p) {
      p.textContent = this.getAttribute('texto') ?? 'Opción Menú';
    }
    if (img) {
      img.src = this.getAttribute('imagen') ?? '/src/assets/svg/list-menu-2.svg';
    }
  }
}

customElements.define('opcion-menu', OpcionMenu);
