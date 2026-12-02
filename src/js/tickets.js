import '../components/ticketCard/ticketCard.js';
import { pedidos, perfil } from './estado.js';

/*
const tickets = [
  {
    identificador: '1',
    fecha: '20/10/21',
    articulos: 5,
    estado: 'Completado',
    total: 200,
  },
  {
    identificador: '2',
    fecha: '22/01/22',
    articulos: 1,
    estado: 'En camino',
    total: 85,
  },
  {
    identificador: '3',
    fecha: '15/05/22',
    articulos: 3,
    estado: 'Preparando',
    total: 145,
  },
  {
    identificador: '4',
    fecha: '02/12/26',
    articulos: 4,
    estado: 'Completado',
    total: 310,
  },
  {
    identificador: '5',
    fecha: '10/10/10',
    articulos: 2,
    estado: 'Cancelado',
    total: 90,
  },
];

*/

export function generarTickets() {
  const contenedor = document.createElement('div');
  contenedor.classList.add('pedidos__tickets');

  pedidos.forEach((ticket) => {
    if (ticket.getIdUsuario() == perfil.getId()) {
      const ticketCard = document.createElement('ticket-card');
      ticketCard.fecha = ticket.getFecha();
      ticketCard.articulos = ticket.getDetalles().length;
      ticketCard.estado = ticket.getEstado();
      console.log(ticket.getTotal())
      ticketCard.total = ticket.getTotal();
      ticketCard.identificador = ticket.getId();
      contenedor.appendChild(ticketCard);
    }
  });
  return contenedor;
}
