import defaultService, { ReservaValidationError } from '../services/reserva.service.js';

export function createReservaController(reservaService = defaultService) {
  return {
    obtenerReservas(_req, res, next) {
      try {
        const reservas = reservaService.listarReservas();
        res.status(200).json(reservas);
      } catch (error) {
        next(error);
      }
    },

    crearReserva(req, res, next) {
      try {
        const reserva = reservaService.registrarReserva(req.body);
        res.status(201).json(reserva);
      } catch (error) {
        if (error instanceof ReservaValidationError) {
          res.status(error.statusCode).json({ error: error.message });
          return;
        }
        next(error);
      }
    }
  };
}

export default createReservaController();
