import '../components/categoriaCard/categoriaCard.js';
import { actualizarComidas } from './comidas.js';

const categorias = ["Todo",'Pizza', 'Hamburguesa', 'Sushi', 'Papas', 'Boneless', 'Alitas'];


export function generarOpcionesCategoria(contenedor, categoriaActiva) {
  contenedor.innerHTML = '';

  categorias.forEach((categoria) => {
    const opcion_categoria = document.createElement('opcion-categoria');
    opcion_categoria.texto = categoria;

    if (categoria === categoriaActiva) {
      opcion_categoria.classList.add('activa');
    }

    opcion_categoria.addEventListener('click', () => {
      contenedor.querySelectorAll('opcion-categoria').forEach((op) => {
        op.classList.remove('activa');
      });
      opcion_categoria.classList.add('activa');
      actualizarComidas(categoria);
    });

    contenedor.appendChild(opcion_categoria);
  });
}