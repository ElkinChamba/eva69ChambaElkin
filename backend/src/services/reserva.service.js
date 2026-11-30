import defaultRepository from '../repositories/reserva.repository.js';

export class ReservaValidationError extends Error {
  constructor(message, statusCode = 400) {
    super(message);
    this.name = 'ReservaValidationError';
    this.statusCode = statusCode;
  }
}

function parseIntegerPositive(value) {
  const parsed =
    typeof value === 'number'
      ? value
      : typeof value === 'string' && value.trim() !== ''
        ? Number(value)
        : NaN;
  if (!Number.isInteger(parsed) || parsed <= 0) {
    return null;
  }
  return parsed;
}

function parseNonNegativeNumber(value) {
  const parsed =
    typeof value === 'number'
      ? value
      : typeof value === 'string' && value.trim() !== ''
        ? Number(value)
        : NaN;
  if (!Number.isFinite(parsed) || parsed < 0) {
    return null;
  }
  return parsed;
}

function calcularTotal(noches, tarifaNoche, alojamiento) {
  const base = noches * tarifaNoche;
  let total = base;
  if (noches > 7) {
    total = base - base * 0.1;
  }
  if (/^[aeiouáéíóúü]/i.test(alojamiento)) {
    total -= 20;
  }
  if (total < 0) {
    total = 0;
  }
  return Math.round((total + Number.EPSILON) * 100) / 100;
}

function generarCodigoConfirmacion(codigo, huesped, noches) {
  const prefijo = codigo.slice(0, 3);
  const longitudHuesped = huesped.length;
  const ultimoDigitoNoches = String(noches).slice(-1);
  return `${prefijo}${longitudHuesped}${ultimoDigitoNoches}`;
}

export function createReservaService(reservaRepository = defaultRepository) {
  return {
    listarReservas() {
      return reservaRepository.findAll();
    },

    registrarReserva(payload) {
      if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
        throw new ReservaValidationError('Los datos de la reserva son obligatorios.');
      }

      const codigo = typeof payload.codigo === 'string' ? payload.codigo.trim() : '';
      const huesped = typeof payload.huesped === 'string' ? payload.huesped.trim() : '';
      const alojamiento =
        typeof payload.alojamiento === 'string' ? payload.alojamiento.trim() : '';
      const noches = parseIntegerPositive(payload.noches);
      const tarifaNoche = parseNonNegativeNumber(payload.tarifa_noche);

      if (!codigo) {
        throw new ReservaValidationError('El código de reserva es obligatorio.');
      }
      if (codigo.length < 4 || codigo.charAt(3) !== '-') {
        throw new ReservaValidationError(
          'El código de reserva debe tener un guion en la cuarta posición.'
        );
      }
      if (!huesped) {
        throw new ReservaValidationError('El nombre del huésped es obligatorio.');
      }
      if (!alojamiento) {
        throw new ReservaValidationError('El nombre del alojamiento es obligatorio.');
      }
      if (noches === null) {
        throw new ReservaValidationError(
          'La cantidad de noches debe ser un número entero mayor que cero.'
        );
      }
      if (tarifaNoche === null) {
        throw new ReservaValidationError(
          'La tarifa por noche debe ser un número mayor o igual a cero.'
        );
      }

      const existente = reservaRepository.findByCodigo(codigo);
      if (existente) {
        throw new ReservaValidationError(
          `Ya existe una reserva registrada con el código ${codigo}.`,
          409
        );
      }

      const total = calcularTotal(noches, tarifaNoche, alojamiento);
      const codigoConfirmacion = generarCodigoConfirmacion(codigo, huesped, noches);

      try {
        return reservaRepository.create({
          codigo,
          huesped,
          alojamiento,
          noches,
          tarifa_noche: tarifaNoche,
          total,
          codigo_confirmacion: codigoConfirmacion
        });
      } catch (error) {
        if (String(error?.message || '').includes('UNIQUE')) {
          throw new ReservaValidationError(
            `Ya existe una reserva registrada con el código ${codigo}.`,
            409
          );
        }
        throw error;
      }
    }
  };
}

export default createReservaService();
