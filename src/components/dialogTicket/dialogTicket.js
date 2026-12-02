import styles from './dialogTicket.css' with { type: 'css' };
import { pedidos } from '../../js/estado.js';

const template = document.createElement('template');
template.innerHTML = /* html */ `
    <dialog>
        <functional-card
            imagen="/src/assets/svg/error.svg"
            id="cerrar"
            aria-label="Cerrar detalles del pedido"
        ></functional-card>
        <h2>Detalles de compra</h2>
        <p>Orden #<span id="pedido"></span> para <span id="nombre">Cliente</span></p>
        <p id="fecha"></p>
        <p id="estado"></p>
        <table>
          <thead>
            <tr>
              <th>Producto</th>
              <th>Cantidad</th>
              <th>Precio</th>
            </tr>
          </thead>
          <tbody>
          </tbody>
        </table>
        <div class="ticket__dinero">
          <p>Total</p>
          <p id="total">$0</p>
        </div>
         <div class="ticket__footer">
          <h3>Gracias por vivir</h3>
          <div class="barcode-fake" aria-hidden="true"></div>
          <button type="button" id="btn_cerrar">Cerrar</button>
        </div>
    </dialog>`;

class DialogTicket extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.adoptedStyleSheets = [styles];
  }

  connectedCallback() {
    const html = template.content.cloneNode(true);
    this.shadowRoot.appendChild(html);
    this.dialog = this.shadowRoot.querySelector('dialog');
    this.enlazarEventos();
    this.sincronizarAtributos();
  }

  enlazarEventos() {
    const cerrar = this.shadowRoot.querySelector('#cerrar');
    const btnCerrar = this.shadowRoot.querySelector('#btn_cerrar');

    cerrar?.addEventListener('click', () => {
      this.close();
    });

    btnCerrar?.addEventListener('click', () => {
      this.close();
    });
  }

  sincronizarAtributos() {
    for (const attr of DialogTicket.observedAttributes) {
      if (this.hasAttribute(attr)) {
        this.aplicarAtributo(attr, this.getAttribute(attr));
      }
    }
    this.renderizarProductos();
  }

  open() {
    this.renderizarProductos();
    this.dialog?.showModal();
  }

  close() {
    this.dialog?.close();
  }

  static get observedAttributes() {
    return ['total', 'fecha', 'estado', 'idpedido', 'nombre'];
  }

  set nombre(value) {
    this.setAttribute('nombre', value ?? '');
  }

  set total(value) {
    this.setAttribute('total', value ?? '0');
  }

  set fecha(value) {
    this.setAttribute('fecha', value ?? '');
  }

  set estado(value) {
    this.setAttribute('estado', value ?? '');
  }

  set idPedido(value) {
    this.setAttribute('idpedido', value ?? '');
  }

  renderizarProductos() {
    const tbody = this.shadowRoot.querySelector('tbody');
    if (!tbody) return;

    const idPedidoActual = String(this.getAttribute('idpedido') ?? '');
    const orden = pedidos.find((item) => String(item.getId()) === idPedidoActual);
    const detalles = typeof orden?.getDetalles === 'function' ? (orden.getDetalles() ?? []) : [];

    tbody.innerHTML = '';

    if (!orden || detalles.length === 0) {
      const filaVacia = document.createElement('tr');
      const celda = document.createElement('td');
      celda.colSpan = 3;
      celda.textContent = 'Sin productos registrados para este pedido';
      filaVacia.appendChild(celda);
      tbody.appendChild(filaVacia);
      return;
    }

    const fragment = document.createDocumentFragment();

    for (const item of detalles) {
      const fila = document.createElement('tr');

      const tdProducto = document.createElement('td');
      tdProducto.textContent = item.nombre ?? 'Producto';

      const tdCantidad = document.createElement('td');
      const cantidad = Number(item.cantidad ?? 0);
      tdCantidad.textContent = String(cantidad);

      const tdPrecio = document.createElement('td');
      const precioUnitario = Number(item.precio ?? 0);
      const subtotal = Number.isFinite(item.total) ? Number(item.total) : precioUnitario * cantidad;
      tdPrecio.textContent = `$${subtotal}`;

      fila.append(tdProducto, tdCantidad, tdPrecio);
      fragment.appendChild(fila);
    }

    tbody.appendChild(fragment);
  }

  aplicarAtributo(name, newValue) {
    const total = this.shadowRoot.querySelector('#total');
    const fecha = this.shadowRoot.querySelector('#fecha');
    const estado = this.shadowRoot.querySelector('#estado');
    const pedido = this.shadowRoot.querySelector('#pedido');
    const nombre = this.shadowRoot.querySelector('#nombre');

    switch (name) {
      case 'total':
        if (total) total.textContent = '$' + (newValue ?? '0');
        break;
      case 'fecha':
        if (fecha) fecha.textContent = newValue ?? 'Lunes, Enero 01, 2000';
        break;
      case 'estado':
        if (estado) estado.textContent = 'Estado: ' + (newValue ?? 'Pendiente');
        break;
      case 'idpedido':
        if (pedido) pedido.textContent = newValue ?? '0';
        this.renderizarProductos();
        break;
      case 'nombre':
        if (nombre) nombre.textContent = newValue || 'Cliente';
        break;
    }
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue === newValue) return;
    this.aplicarAtributo(name, newValue);
  }
}

customElements.define('dialog-ticket', DialogTicket);
