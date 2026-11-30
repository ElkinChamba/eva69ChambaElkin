import express from 'express';
import cors from 'cors';
import reservaRoutes from './routes/reserva.routes.js';

export function createApp(routes = reservaRoutes) {
  const app = express();
  app.use(cors());
  app.use(express.json());
  app.use((err, _req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
      res.status(400).json({ error: 'El cuerpo de la solicitud no tiene un formato JSON valido.' });
      return;
    }
    next(err);
  });
  app.use(routes);
  app.use((_req, res) => {
    res.status(404).json({ error: 'Ruta no encontrada.' });
  });
  app.use((err, _req, res, _next) => {
    res.status(500).json({ error: 'Ocurrio un error interno en el servidor.' });
  });
  return app;
}

export default createApp();
