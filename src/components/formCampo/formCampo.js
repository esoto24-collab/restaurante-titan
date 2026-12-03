import styles from './formCampo.css' with { type: 'css' };

const PATRON_SOLO_LETRAS = "^[A-Za-zÀ-ÿ\\u00f1\\u00d1\\s'\\-]+$";

const template = document.createElement('template');
template.innerHTML = /* html */ `
    <label for="campo">Campo</label>
    <input 
      type="text" 
      id="campo"
      name="campo" 
      required 
      placeholder="Ejemplo"
      data-error-para="error-campo-msg"  
    />
    <span>Error Mensaje</span>`;

class FormCampo extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.adoptedStyleSheets = [styles];
  }

  connectedCallback() {
    const html = template.content.cloneNode(true);

    const label = html.querySelector('label');
    const idCampo = this.getAttribute('identificador') ?? 'campo';
    const idError = this.getAttribute('error') ?? `error-${idCampo}`;
    label.textContent = this.getAttribute('nombre') ?? 'Campo';
    label.setAttribute('for', idCampo);

    const input = html.querySelector('input');
    input.type = this.getAttribute('tipo') ?? 'text';
    input.id = idCampo;
    input.name = idCampo;
    input.placeholder = this.getAttribute('ejemplo') ?? '';
    input.dataset.errorPara = idError;
    input.setAttribute('aria-describedby', idError);
    input.minLength = this.getAttribute('minimo') ?? 0;
    input.maxLength = this.getAttribute('maximo') ?? 999;

    const span = html.querySelector('span');
    span.id = idError;
    span.setAttribute('role', 'alert');
    span.setAttribute('aria-live', 'polite');

    if (this.getAttribute('tipo') == 'text') {
      input.pattern = PATRON_SOLO_LETRAS;
    }

    if (input.type === 'date') {
      const hoy = new Date();
      const anio = hoy.getFullYear();
      const mes = String(hoy.getMonth() + 1).padStart(2, '0');
      const dia = String(hoy.getDate()).padStart(2, '0');
      input.min = '1900-01-01';
      input.max = `${anio}-${mes}-${dia}`;
    }

    this.shadowRoot.appendChild(html);

    this.enlazarEventos();
  }

  enlazarEventos() {
    const input = this.shadowRoot.querySelector('input');

    input.addEventListener('input', () => {
      input.setCustomValidity('');
      this.validar();
    });
    input.addEventListener('change', () => {
      input.setCustomValidity('');
      this.validar();
    });
    input.addEventListener('blur', () => this.validar());
  }

  validar() {
    const input = this.shadowRoot.querySelector('input');
    const span = this.shadowRoot.querySelector('span');

    if (!input || !span) return true;

    this.setAttribute('data-interacted', 'true');

    if (input.validity.valid) {
      input.setAttribute('aria-invalid', 'false');
      span.textContent = '';
      span.style.display = 'none';
      return true;
    }

    input.setAttribute('aria-invalid', 'true');
    span.textContent = this.obtenerMensajeError(input);
    span.style.display = 'block';
    return false;
  }

  marcarError(mensaje) {
    const input = this.shadowRoot?.querySelector('input');
    if (!input) return;
    input.setCustomValidity(mensaje);
    this.validar();
  }

  obtenerMensajeError(input) {
    if (input.validity.customError) {
      return input.validationMessage;
    }
    if (input.validity.badInput) {
      return 'El formato introducido no es válido.';
    }
    if (input.validity.valueMissing) {
      return 'Este campo es obligatorio.';
    }
    if (input.validity.rangeOverflow) {
      return 'La fecha no puede ser mayor a hoy.';
    }
    if (input.validity.rangeUnderflow) {
      return 'La fecha debe ser a partir de 1900.';
    }
    if (input.validity.typeMismatch) {
      return 'El formato introducido no es válido.';
    }
    if (input.validity.tooShort) {
      return `Debe tener al menos ${input.minLength} caracteres.`;
    }
    if (input.validity.tooLong) {
      return `Debe tener como máximo ${input.maxLength} caracteres.`;
    }
    if (input.validity.patternMismatch) {
      return 'El formato no coincide con el requerido.';
    }

    return input.validationMessage;
  }

  static get observedAttributes() {
    return ['identificador', 'nombre', 'nombre', 'tipo', 'ejemplo', 'error', 'minimo', 'maximo'];
  }

  get identificador() {
    return this.getAttribute('identificador');
  }

  set identificador(value) {
    this.setAttribute('identificador', value);
  }

  get nombre() {
    return this.getAttribute('nombre');
  }

  set nombre(value) {
    this.setAttribute('nombre', value);
  }

  get tipo() {
    return this.getAttribute('tipo');
  }

  set tipo(value) {
    this.setAttribute('tipo', value);
  }

  get ejemplo() {
    return this.getAttribute('ejemplo');
  }

  set ejemplo(value) {
    this.setAttribute('ejemplo', value);
  }

  get error() {
    return this.getAttribute('error');
  }

  set error(value) {
    this.setAttribute('error', value);
  }

  get minimo() {
    return this.getAttribute('minimo');
  }

  set minimo(value) {
    this.setAttribute('minimo', value);
  }

  get maximo() {
    return this.getAttribute('maximo');
  }

  set maximo(value) {
    this.setAttribute('maximo', value);
  }

  get valor() {
    const input = this.shadowRoot?.querySelector('input');
    return input ? input.value : (this.getAttribute('valor') ?? '');
  }

  set valor(value) {
    const limpio = value ?? '';
    this.setAttribute('valor', limpio);
    const input = this.shadowRoot?.querySelector('input');
    if (input) {
      input.value = limpio;
    }
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue === newValue) return;

    const label = this.shadowRoot.querySelector('label');
    const input = this.shadowRoot.querySelector('input');
    const span = this.shadowRoot.querySelector('span');

    if (!label || !input) return;

    switch (name) {
      case 'nombre':
        label.textContent = newValue ?? 'Campo';
        break;
      case 'identificador':
        label.setAttribute('for', newValue);
        input.id = newValue;
        input.name = newValue;
        break;
      case 'tipo':
        input.type = newValue ?? 'text';
        break;
      case 'ejemplo':
        input.placeholder = newValue ?? '';
        break;
      case 'error':
        input.dataset.errorPara = newValue;
        if (span) span.id = newValue;
        break;
      case 'minimo':
        input.minLength = Number(newValue) || 0;
        break;
      case 'maximo':
        input.maxLength = Number(newValue) || 99;
        break;
      case 'valor':
        input.value = newValue;
        break;
    }
  }
}

customElements.define('form-campo', FormCampo);
