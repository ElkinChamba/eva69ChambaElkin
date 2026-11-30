import { Router } from 'express';
import defaultController from '../controllers/reserva.controller.js';

export function createReservaRoutes(reservaController = defaultController) {
  const router = Router();
  router.get('/reservas', reservaController.obtenerReservas);
  router.post('/reservas', reservaController.crearReserva);
  return router;
}

export default createReservaRoutes();
