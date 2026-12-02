import styles from './titanTitulo.css' with { type: 'css' };

const template = document.createElement('template');
template.innerHTML = /* html */ `
   <span class="titulo-marca">TITAN</span>`;

class TitanTitulo extends HTMLElement {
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
  }

  static get observedAttributes() {
    return [''];
  }
}

customElements.define('titan-titulo', TitanTitulo);
