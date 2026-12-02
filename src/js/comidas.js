import '../components/comidaCard/comidaCard.js';
import { comidas } from './estado.js';

export { comidas };

export function generarComidas(categoria) {
  const contenedor = document.createElement('div');
  contenedor.classList.add('comidas');

  comidas.forEach((comida) => {
    const tipo =
      typeof comida.getIdCategoriasComida === 'function'
        ? comida.getIdCategoriasComida()
        : comida.tipo;
    const nombre = typeof comida.getNombre === 'function' ? comida.getNombre() : comida.nombre;
    const descripcion =
      typeof comida.getDescripcion === 'function' ? comida.getDescripcion() : comida.descripcion;
    const precio = typeof comida.getPrecio === 'function' ? comida.getPrecio() : comida.precio;
    const imagen = typeof comida.getImagen === 'function' ? comida.getImagen() : comida.imagen;
    const stock = typeof comida.getStock === 'function' ? comida.getStock() : (comida.stock ?? 10);

    const mostrarTodas = !categoria || categoria === 'Todo';
    if (mostrarTodas || tipo === categoria) {
      const comidaCard = document.createElement('comida-card');
      comidaCard.nombre = nombre;
      comidaCard.descripcion = descripcion;
      comidaCard.precio = precio;
      comidaCard.imagen = imagen || '/src/assets/img/categoriaPizza.jpg';
      comidaCard.stock = stock;
      contenedor.appendChild(comidaCard);
    }
  });

  return contenedor;
}

export function actualizarComidas(categoria) {
  const contenidoMenu = document.querySelector('.comidas');
  if (!contenidoMenu) return;

  contenidoMenu.innerHTML = '';
  contenidoMenu.replaceWith(generarComidas(categoria));
}
