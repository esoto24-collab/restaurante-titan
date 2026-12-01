import '../components/categoriaCard/categoriaCard.js';

const categorias = ["Pizza","Spaguetti"];

export function generarOpcionesCategoria(contenedor) {
  categorias.forEach((categoria) => {
    const opcion_categoria = document.createElement('opcion-categoria');
    opcion_categoria.texto = categoria
    contenedor.appendChild(opcion_categoria);
  });
}