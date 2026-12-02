import styles from './functionalCard.css' with { type: 'css' };

const template = document.createElement('template');
template.innerHTML = /* html */ `
    <button type="button" class="fc-btn">
      <img src="" alt="" aria-hidden="true" />
    </button>`;

class FunctionalCard extends HTMLElement {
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
    this.#sincronizar();
  }

  static get observedAttributes() {
    return ['imagen', 'aria-label'];
  }

  get imagen() {
    return this.getAttribute('imagen');
  }

  set imagen(value) {
    this.setAttribute('imagen', value);
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue !== newValue) {
      this.#sincronizar();
    }
  }

  #sincronizar() {
    const img = this.shadowRoot?.querySelector('img');
    const btn = this.shadowRoot?.querySelector('button');
    if (img) {
      img.src = this.getAttribute('imagen') ?? '/src/assets/svg/menu.svg';
    }
    if (btn) {
      const etiqueta = this.getAttribute('aria-label') || 'Acción';
      btn.setAttribute('aria-label', etiqueta);
    }
  }
}

customElements.define('functional-card', FunctionalCard);
