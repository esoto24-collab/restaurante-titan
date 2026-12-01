import styles from './opcionCategoria.css' with { type: 'css' };

const template = document.createElement('template');
template.innerHTML = /* html */ `
  <button type="button" class="opcion"></button>
`;

class OpcionCategoria extends HTMLElement {
  static get observedAttributes() {
    return ['texto'];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.adoptedStyleSheets = [styles];
    this.shadowRoot.appendChild(template.content.cloneNode(true));
    this._boton = this.shadowRoot.querySelector('.opcion');

    this.addEventListener('click', () => {
      this.classList.toggle('activa');
    });
  }

  connectedCallback() {
    this._render();
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (name === 'texto' && oldValue !== newValue) {
      this._render();
    }
  }

  set texto(valor) {
    if (valor == null) {
      this.removeAttribute('texto');
    } else {
      this.setAttribute('texto', valor);
    }
  }

  get texto() {
    return this.getAttribute('texto');
  }

  _render() {
    if (this._boton) {
      this._boton.textContent = this.getAttribute('texto') ?? 'Categoria';
    }
  }
}

customElements.define('opcion-categoria', OpcionCategoria);