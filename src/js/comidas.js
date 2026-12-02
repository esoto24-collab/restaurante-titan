import '../components/comidaCard/comidaCard.js';

const comidas = [
  {
    nombre: 'Pizza Coloso de Pepperoni',
    precio: 245.0,
    tipo: 'Pizza',
    descripcion:
      'Masa gruesa horneada en piedra, salsa de tomate especiada, doble capa de mozzarella fundida y abundante pepperoni crujiente.',
  },
  {
    nombre: 'Pizza Megalodón Cuatro Quesos',
    precio: 260.0,
    tipo: 'Pizza',
    descripcion:
      'Mezcla cremosa de mozzarella, cheddar, parmesano y queso azul sobre base artesanal con toque de ajo rostizado y orégano.',
  },
  {
    nombre: 'Rollo Leviatán Empanizado',
    precio: 165.0,
    tipo: 'Sushi',
    descripcion:
      'Rollo crujiente relleno de camarón tempura, queso crema y aguacate, coronado con surimi tampico y salsa de anguila.',
  },
  {
    nombre: 'Rollo Titán Fuego',
    precio: 175.0,
    tipo: 'Sushi',
    descripcion:
      'Rollo especial con salmón, pepino y queso crema, cubierto con láminas de atún sellado, chile serrano y aderezo chipotle.',
  },
  {
    nombre: 'Papas Volcán de Queso y Tocino',
    precio: 135.0,
    tipo: 'Papas',
    descripcion:
      'Montaña de papas a la francesa doradas y crujientes bañadas en salsa de queso cheddar caliente, trozos de tocino y cebollín.',
  },
  {
    nombre: 'Papas Gajo Bestia',
    precio: 145.0,
    tipo: 'Papas',
    descripcion:
      'Papas gajo sazonadas con especias ahumadas, gratinadas con queso y acompañadas de aderezo ranch de la casa.',
  },
  {
    nombre: 'Boneless Titán BBQ Ahumado',
    precio: 170.0,
    tipo: 'Boneless',
    descripcion:
      'Jugosos trozos de pechuga empanizados al momento y bañados en salsa BBQ ahumada con un toque dulce y especiado.',
  },
  {
    nombre: 'Boneless Furia Mango Habanero',
    precio: 175.0,
    tipo: 'Boneless',
    descripcion:
      'Crujientes boneless cubiertos con glaseado tropical de mango natural y el picor intenso del chile habanero.',
  },
  {
    nombre: 'Alitas Kraken Búfalo Clásico',
    precio: 180.0,
    tipo: 'Alitas',
    descripcion:
      'Alitas doradas por fuera y tiernas por dentro, bañadas en salsa búfalo tradicional con mantequilla y servidas con apio y aderezo.',
  },
  {
    nombre: 'Hamburguesa Cíclope Doble Queso',
    precio: 195.0,
    tipo: 'Hamburguesa',
    descripcion:
      'Doble carne de res a la parrilla con doble queso americano y cheddar, lechuga fresca, jitomate y salsa secreta de la casa.',
  },
];

export function generarComidas(categoria) {
  const contenedor = document.createElement('div');
  contenedor.classList.add('comidas');

  comidas.forEach((comida) => {
    const mostrarTodas = !categoria || categoria === 'Todo';
    if (mostrarTodas || comida.tipo === categoria) {
      const comidaCard = document.createElement('comida-card');
      comidaCard.nombre = comida.nombre;
      comidaCard.descripcion = comida.descripcion;
      comidaCard.precio = comida.precio;
      comidaCard.imagen = '/src/assets/img/categoriaPizza.jpg';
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
