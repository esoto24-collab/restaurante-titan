export function mostrarAviso(mensaje, { tipo = 'info', duracion = 1500 } = {}) {
  document.querySelector('aviso-pop')?.cerrar();

  const popup = document.createElement('aviso-pop');
  popup.setAttribute('mensaje', mensaje);
  popup.setAttribute('tipo', tipo);
  popup.setAttribute('duracion', String(duracion));

  if (typeof popup.showPopover === 'function') {
    popup.popover = 'manual';
  }

  document.body.appendChild(popup);

  if (typeof popup.showPopover === 'function') {
    try {
      popup.showPopover();
    } catch {
      // respaldo si el navegador no soporta popover
    }
  }

  return popup;
}

export function convertirFecha(textoFecha, { sigloCorto = 2000, locale = 'es-MX' } = {}) {
  if (typeof textoFecha !== 'string' || !textoFecha.trim()) {
    throw new Error(`Formato de fecha inválido: "${textoFecha}"`);
  }

  const limpia = textoFecha.trim();
  let diaStr;
  let mesStr;
  let anioStr;

  if (/^\d{4}-\d{2}-\d{2}$/.test(limpia)) {
    [anioStr, mesStr, diaStr] = limpia.split('-');
  } else {
    const partes = limpia.replace(/\s*\/\s*/g, '/').split('/');
    if (partes.length !== 3) {
      throw new Error(`Formato de fecha inválido: "${textoFecha}"`);
    }
    [diaStr, mesStr, anioStr] = partes;
  }

  const dia = Number(diaStr);
  const mes = Number(mesStr);
  let anio = Number(anioStr);

  if (Number.isNaN(dia) || Number.isNaN(mes) || Number.isNaN(anio)) {
    throw new Error(`La fecha contiene valores no numéricos: "${textoFecha}"`);
  }

  if (anioStr.length <= 2) {
    anio += sigloCorto;
  }

  const fecha = new Date(anio, mes - 1, dia);

  const esValida =
    fecha.getFullYear() === anio && fecha.getMonth() === mes - 1 && fecha.getDate() === dia;

  if (!esValida) {
    throw new Error(`Fecha inexistente en el calendario: "${textoFecha}"`);
  }

  const capitalizar = (str) => str.charAt(0).toUpperCase() + str.slice(1);

  const diaSemana = capitalizar(new Intl.DateTimeFormat(locale, { weekday: 'long' }).format(fecha));
  const nombreMes = capitalizar(new Intl.DateTimeFormat(locale, { month: 'long' }).format(fecha));

  const formatoTicket = `${diaSemana}, ${nombreMes} ${dia}, ${anio}`;
  const fecha_nacimiento = `${dia} de ${nombreMes} de ${anio}`;

  return {
    dia,
    mes,
    anio,
    diaSemana,
    nombreMes,
    formatoTicket,
    date: fecha,
    fecha_nacimiento,
  };
}