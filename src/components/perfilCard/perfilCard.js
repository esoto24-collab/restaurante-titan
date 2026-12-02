import styles from './perfilCard.css' with { type: 'css' };

const template = document.createElement('template');
template.innerHTML = /* html */ `
      <div class="perfil__nombre">
          <div class="perfil__avatar" aria-hidden="true">
            <img src="/src/assets/svg/user.svg" alt="" />
          </div>
          <h3 id="nombre_usuario">Usuario</h3>
      </div>
      <hr />
      <div class="perfil__informacion">
          <div class="perfil__dato">
            <em>Correo electrónico</em>
            <p id="correo_usuario">usuario@correo.com</p>
          </div>
          <div class="perfil__dato">
            <em>Fecha de nacimiento</em>
            <p id="fecha_nacimiento_usuario">11 de noviembre de 2026</p>
          </div>
          <hr class="dash" />
          <div class="perfil__opciones">
            <button type="button" id="editar">Editar</button>
            <button type="button" id="borrar">Borrar</button>
          </div>
        </div>
    `;

class PerfilCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.adoptedStyleSheets = [styles];
  }

  connectedCallback() {
    const html = template.content.cloneNode(true);
    html.querySelector('#nombre_usuario').textContent = this.getAttribute('nombre') ?? 'Memo';
    html.querySelector('#correo_usuario').textContent = this.getAttribute('correo') ?? 'Memo';
    html.querySelector('#fecha_nacimiento_usuario').textContent =
      this.getAttribute('fecha_nacimiento') ?? 'Memo';
    this.shadowRoot.appendChild(html);
    this.enlazarEventos();
  }

  enlazarEventos() {
    const editar = this.shadowRoot.querySelector('#editar');
    const borrar = this.shadowRoot.querySelector('#borrar');

    editar.addEventListener('click', () => {
      const evento = new CustomEvent('editar-perfil', {
        bubbles: true,
        cancelable: true,
        composed: true,
      });

      this.dispatchEvent(evento)
    });

    borrar.addEventListener('click', () => {
      const evento = new CustomEvent('borrar-perfil', {
        bubbles: true,
        cancelable: true,
        composed: true,
      });

      this.dispatchEvent(evento);
    });
  }

  static get observedAttributes() {
    return ['nombre', 'correo', 'fecha_nacimiento'];
  }

  get nombre() {
    return this.getAttribute('nombre');
  }

  set nombre(value) {
    this.setAttribute('nombre', value);
  }

  get correo() {
    return this.getAttribute('correo');
  }

  set correo(value) {
    this.setAttribute('correo', value);
  }

  get fechaNacimiento() {
    return this.getAttribute('fecha_nacimiento');
  }

  set fechaNacimiento(value) {
    this.setAttribute('fecha_nacimiento', value);
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue === newValue) return;

    const nombre = this.shadowRoot.querySelector('#nombre_usuario');
    const correo = this.shadowRoot.querySelector('#correo_usuario');
    const fecha_nacimiento = this.shadowRoot.querySelector('#fecha_nacimiento_usuario');

    if (!nombre || !correo || !fecha_nacimiento) return;

    switch (name) {
      case 'nombre':
        nombre.textContent = newValue ?? 'Campo';
        break;
      case 'correo':
        correo.textContent = newValue ?? 'text';
        break;
      case 'fecha_nacimiento':
        fecha_nacimiento.textContent = newValue ?? 'text';
        break;
    }
  }
}

customElements.define('perfil-card', PerfilCard);
