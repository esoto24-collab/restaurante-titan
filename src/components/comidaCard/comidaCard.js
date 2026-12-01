import styles from './comidaCard.css' with { type: 'css' };

const template = document.createElement('template');
template.innerHTML = /* html */ `
    <img
        class="comida__imagen"
        src="https://via.placeholder.com/100"
    />
    <div class="comida__informacion">
        <h3>Comida</h3>
        <p>Informacion de la comida en cuestion como lo puedes ser sus ingredientes</p>
        <hr>
        <div>
            <strong>$120 MXN</strong>
            <button id="add">Añadir </button>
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
    const html = template.content.cloneNode(true);
    html.querySelector("h3").textContent = this.getAttribute("nombre") ?? "Comida"
    html.querySelector("p").textContent = this.getAttribute("descripcion") ?? "descripcion"
    html.querySelector("strong").textContent = "$"+(this.getAttribute("precio") ?? "0")+ " MXN" 
    html.querySelector("img").src = this.getAttribute("imagen")
    this.shadowRoot.appendChild(html);
    this.enlazarEventos()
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

      this.dispatchEvent(evento)
    });
  }


  static get observedAttributes() {
    return ['nombre', 'descripcion', 'precio', 'imagen'];
  }


  get nombre(){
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
    this.setAttribute('precio',value);
  }

  set imagen(value){
    this.setAttribute('imagen',value);
  }
}

customElements.define('comida-card', ComidaCard);
