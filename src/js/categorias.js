import '../components/categoriaCard/categoriaCard.js';
import { generarMenu } from './navegacion.js';
import { categoriasCatalogo, comidas } from './estado.js';

const categoriasRespaldo = [
  {
    nombre: 'Pizza',
    descripcion: 'Masa artesanal horneada al momento con queso derretido e ingredientes frescos.',
    disponibles: 0,
    imagen: 'src/assets/img/categoriaPizza.jpg',
  },
  {
    nombre: 'Hamburguesa',
    descripcion:
      'Carne jugosa a la parrilla en pan brioche con queso fundido y aderezos de la casa.',
    disponibles: 0,
    imagen: 'src/assets/img/categoriaHamburguesa.jpg',
  },
  {
    nombre: 'Sushi',
    descripcion:
      'Rollos frescos, empanizados y especiales preparados al instante con ingredientes selectos.',
    disponibles: 0,
    imagen: 'src/assets/img/categoriaSushi.jpg',
  },
  {
    nombre: 'Papas',
    descripcion: 'Crujientes papas a la francesa, gajo y especiales bañadas en queso y toppings.',
    disponibles: 0,
    imagen: 'src/assets/img/categoriaPapas.jpg',
  },
  {
    nombre: 'Boneless',
    descripcion: 'Trozos de pechuga de pollo empanizados y bañados en tu salsa favorita.',
    disponibles: 0,
    imagen: 'src/assets/img/categoriaBoneless.jpg',
  },
  {
    nombre: 'Alitas',
    descripcion:
      'Alitas crujientes y jugosas glaseadas en salsas clásicas, dulces o extra picantes.',
    disponibles: 0,
    imagen: 'src/assets/img/categoriaAlitas.jpg',
  },
];

export function generarCategorias() {
  const contenedor = document.createElement('div');
  contenedor.classList.add('categorias');
  const lista = categoriasCatalogo.length > 0 ? categoriasCatalogo : categoriasRespaldo;

  lista.forEach((categoria) => {
    const disponiblesReales =
      comidas.length > 0
        ? comidas.filter((item) => item.getIdCategoriasComida() === categoria.nombre).length
        : (categoria.disponibles ?? 0);

    const categoriaCard = document.createElement('categoria-card');
    categoriaCard.nombre = categoria.nombre;
    categoriaCard.descripcion = categoria.descripcion;
    categoriaCard.disponibles = disponiblesReales;
    categoriaCard.imagen = categoria.imagen;
    contenedor.appendChild(categoriaCard);

    categoriaCard.addEventListener('click', () => {
      generarMenu(categoria.nombre);
    });
  });
  return contenedor;
}
