import styles from './socialCard.css' with { type: 'css' };

const NOMBRES_RED = {
  youtube: 'YouTube',
  instagram: 'Instagram',
  twitter: 'X (Twitter)',
  discord: 'Discord',
  facebook: 'Facebook',
  github: 'GitHub',
};

const template = document.createElement('template');
template.innerHTML = /* html */ `
    <a href="" target="_blank" rel="noopener noreferrer">
        <img src="" alt="" aria-hidden="true" />
    </a>`;

class SocialCard extends HTMLElement {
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

    const link = this.shadowRoot.querySelector('a');
    const img = this.shadowRoot.querySelector('img');
    const imagen = this.getAttribute('imagen') ?? '';

    link.href =
      this.getAttribute('link') ?? 'https://github.com/esoto24-collab/restaurante-titan';
    img.src = imagen;

    const clave = Object.keys(NOMBRES_RED).find((k) => imagen.toLowerCase().includes(k));
    const redNombre = clave ? NOMBRES_RED[clave] : 'Red social';
    link.setAttribute('aria-label', `Visitar ${redNombre} de Titán`);
  }

  static get observedAttributes() {
    return ['link', 'imagen'];
  }
}

customElements.define('social-card', SocialCard);
