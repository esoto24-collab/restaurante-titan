import styles from './avisoPop.css' with { type: 'css' };

const template = document.createElement('template');
template.innerHTML = /* html */ `
    <div class="aviso" role="status">
        <span class="mensaje"></span>
        <button type="button" aria-label="Cerrar aviso">✕</button>
    </div>
    `;

class AvisoPop extends HTMLElement {
  #timer = null;
  #cerrando = false;

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.appendChild(template.content.cloneNode(true));
    this.shadowRoot.adoptedStyleSheets = [styles];
  }

  static get observedAttributes() {
    return ['mensaje', 'tipo', 'duracion'];
  }

  connectedCallback() {
    this.#renderizar();

    this.shadowRoot.querySelector('button')?.addEventListener('click', () => {
      this.cerrar();
    });

    const duracion = Number(this.getAttribute('duracion') ?? 3000);
    if (duracion > 0) {
      this.#timer = setTimeout(() => this.cerrar(), duracion);
    }
  }

  disconnectedCallback() {
    clearTimeout(this.#timer);
  }

  attributeChangedCallback() {
    this.#renderizar();
  }

  get mensaje() {
    return this.getAttribute('mensaje') ?? '';
  }

  set mensaje(val) {
    this.setAttribute('mensaje', val ?? '');
  }

  get tipo() {
    return this.getAttribute('tipo') ?? 'info';
  }

  set tipo(val) {
    this.setAttribute('tipo', val ?? 'info');
  }

  cerrar() {
    if (this.#cerrando) return;
    this.#cerrando = true;
    clearTimeout(this.#timer);

    const caja = this.shadowRoot?.querySelector('.aviso');
    if (!caja) {
      this.#finalizarCierre();
      return;
    }

    const sinAnimacion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (sinAnimacion) {
      this.#finalizarCierre();
      return;
    }

    caja.classList.add('saliendo');
    caja.addEventListener('animationend', () => this.#finalizarCierre(), { once: true });

    // Respaldo por si animationend no dispara
    setTimeout(() => this.#finalizarCierre(), 350);
  }

  #finalizarCierre() {
    if (!this.isConnected) return;
    try {
      if (typeof this.hidePopover === 'function' && this.matches(':popover-open')) {
        this.hidePopover();
      }
    } catch {
      // ignora si el popover ya estaba cerrado
    }
    this.dispatchEvent(new CustomEvent('cerrar-aviso', { bubbles: true }));
    this.remove();
  }

  #renderizar() {
    const span = this.shadowRoot?.querySelector('.mensaje');
    if (span) {
      span.textContent = this.mensaje;
    }
  }
}

customElements.define('aviso-pop', AvisoPop);
