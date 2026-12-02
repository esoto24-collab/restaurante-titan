import styles from './opcionCategoria.css' with { type: 'css' };

const template = document.createElement('template');
template.innerHTML = /* html */ `
  <button type="button" class="opcion" aria-pressed="false"></button>
`;

class OpcionCategoria extends HTMLElement {
  #observer = null;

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
    this.#sincronizarEstado();

    this.#observer = new MutationObserver(() => this.#sincronizarEstado());
    this.#observer.observe(this, { attributes: true, attributeFilter: ['class'] });
  }

  disconnectedCallback() {
    this.#observer?.disconnect();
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

  #sincronizarEstado() {
    if (this._boton) {
      this._boton.setAttribute('aria-pressed', String(this.classList.contains('activa')));
    }
  }

  _render() {
    if (this._boton) {
      this._boton.textContent = this.getAttribute('texto') ?? 'Categoría';
    }
  }
}

customElements.define('opcion-categoria', OpcionCategoria);
