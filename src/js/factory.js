import { usuarios } from "./estado.js";

const ROLES_VALIDOS = new Set(['admin', 'user']);

export function crearUsuario(
  nombre,
  correo,
  fecha_nacimiento,
  telefono,
  password,
  rol = 'user',
  idPersonalizado = null
) {
  const id = idPersonalizado !== null ? Number(idPersonalizado) : usuarios.length;
  let rolUsuario = ROLES_VALIDOS.has(rol) ? rol : 'user';

  const getNombre = () => nombre;
  const getCorreo = () => correo;
  const getFechaNacimiento = () => fecha_nacimiento;
  const getTelefono = () => telefono;
  const getPassword = () => password;
  const getRol = () => rolUsuario;
  const getId = () => id;

  const setNombre = (value) => (nombre = value);
  const setCorreo = (value) => (correo = value);
  const setFechaNacimiento = (value) => (fecha_nacimiento = value);
  const setTelefono = (value) => (telefono = value);
  const setRol = (value) => {
    if (ROLES_VALIDOS.has(value)) {
      rolUsuario = value;
    }
  };
  //const setPassword = (value) => password = value;

  return {
    getNombre,
    getFechaNacimiento,
    getTelefono,
    getCorreo,
    getPassword,
    getRol,
    setNombre,
    setCorreo,
    setFechaNacimiento,
    setTelefono,
    setRol,
    getId,
  };
}


export function crearCategoriaComida(id, nombre, imagen, descripcion) {
  const getId = () => id;
  const getNombre = () => nombre;
  const getImagen = () => imagen;
  const getDescripcion = () => descripcion;

  const setId = (value) => (id = value);
  const setNombre = (value) => (nombre = value);
  const setImagen = (value) => (imagen = value);
  const setDescripcion = (value) => (descripcion = value);

  return {
    getId,
    getNombre,
    getImagen,
    getDescripcion,
    setId,
    setNombre,
    setImagen,
    setDescripcion,
  };
}


export function crearProducto(
  id,
  nombre,
  id_categoriasComida,
  precio,
  descripcion,
  stock,
  imagen
) {
  const getId = () => id;
  const getNombre = () => nombre;
  const getIdCategoriasComida = () => id_categoriasComida;
  const getPrecio = () => precio;
  const getDescripcion = () => descripcion;
  const getStock = () => stock;
  const getImagen = () => imagen;

  const setId = (value) => (id = value);
  const setNombre = (value) => (nombre = value);
  const setIdCategoriasComida = (value) => (id_categoriasComida = value);
  const setPrecio = (value) => (precio = value);
  const setDescripcion = (value) => (descripcion = value);
  const setStock = (value) => (stock = value);
  const setImagen = (value) => (imagen = value);

  return {
    getId,
    getNombre,
    getIdCategoriasComida,
    getPrecio,
    getDescripcion,
    getStock,
    getImagen,
    setId,
    setNombre,
    setIdCategoriasComida,
    setPrecio,
    setDescripcion,
    setStock,
    setImagen,
  };
}

export function crearOrden(id, idUsuario, fecha, estado="Pendiente", total,detalles) {
  const getId = () => id;
  const getIdUsuario = () => idUsuario;
  const getFecha = () => fecha;
  const getEstado = () => estado;
  const getTotal = () => total;
  const getDetalles = () => detalles;

  const setId = (value) => (id = value);
  const setIdUsuario = (value) => (idUsuario = value);
  const setFecha = (value) => (fecha = value);
  const setEstado = (value) => (estado = value);
  const setTotal = (value) => (total = value);
  const setDetalles = (value) => (detalles = value);

  return {
    getId,
    getIdUsuario,
    getFecha,
    getEstado,
    getTotal,
    getDetalles,
    setId,
    setIdUsuario,
    setFecha,
    setEstado,
    setTotal,
    setDetalles
  };
}

