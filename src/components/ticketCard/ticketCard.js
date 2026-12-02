import styles from './ticketCard.css' with { type: 'css' };

const template = document.createElement('template');
template.innerHTML = /* html */ `
    <div class="ticket__estado">
        <strong id="ticket_fecha">24/11/26</strong>
        <p id="ticket_estado">Completado</p>
    </div>
    <hr>
    <div class="ticket__dinero">
        <span id="ticket_articulos">5 articulos</span>
        <strong id="ticket_total">$200 MXN</strong>
    </div>`;

class TicketCard extends HTMLElement {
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

    if (!this.hasAttribute('tabindex')) {
      this.setAttribute('tabindex', '0');
    }
    if (!this.hasAttribute('role')) {
      this.setAttribute('role', 'button');
    }

    const fecha = this.fecha ?? '00/00/00';
    const estado = this.estado ?? 'Pendiente';
    const articulos = this.articulos ?? '0';
    const total = this.total ?? '0';

    this.shadowRoot.querySelector('#ticket_fecha').textContent = fecha;
    const estadoEl = this.shadowRoot.querySelector('#ticket_estado');
    estadoEl.textContent = estado;
    estadoEl.dataset.estado = estado.trim().toLowerCase();

    this.shadowRoot.querySelector('#ticket_articulos').textContent = `${articulos} artículos`;
    this.shadowRoot.querySelector('#ticket_total').textContent = `$${total} MXN`;
    this.setAttribute(
      'aria-label',
      `Ver detalles del pedido del ${fecha}, estado ${estado}, total $${total} MXN`
    );
  }

  enlazarEventos() {
    this.addEventListener('click', () => {
      const evento = new CustomEvent('click-ticket', {
        detail: {
          fecha: this.fecha,
          estado: this.estado,
          articulos: this.articulos,
          total: this.total,
          identificador: this.identificador,
        },
        bubbles: true,
        cancelable: true,
        composed: true,
      });

      this.dispatchEvent(evento);
    });

    this.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.click();
      }
    });
  }

  static get observedAttributes() {
    return ['fecha', 'articulos', 'estado', 'total','identificador'];
  }

  get fecha() {
    return this.getAttribute('fecha');
  }

  set fecha(valor) {
    this.setAttribute('fecha', valor);
  }

  get articulos() {
    return this.getAttribute('articulos');
  }

  set articulos(valor) {
    this.setAttribute('articulos', valor);
  }

  get estado() {
    return this.getAttribute('estado');
  }

  set estado(valor) {
    this.setAttribute('estado', valor);
  }

  get total() {
    return this.getAttribute('total');
  }

  set total(valor) {
    this.setAttribute('total', valor);
  }

  get identificador(){
    return this.getAttribute('identificador');
  }

  set identificador(valor){
    this.setAttribute('identificador', valor);
  }
}

customElements.define('ticket-card', TicketCard);
