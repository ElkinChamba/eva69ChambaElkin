import db from '../db/database.js';

export function createReservaRepository(database = db) {
  const selectAllStmt = database.prepare(`
    SELECT codigo, huesped, alojamiento, noches, tarifa_noche, total, codigo_confirmacion
    FROM reservas
    ORDER BY rowid DESC
  `);

  const selectByCodigoStmt = database.prepare(`
    SELECT codigo, huesped, alojamiento, noches, tarifa_noche, total, codigo_confirmacion
    FROM reservas
    WHERE codigo = ?
  `);

  const insertStmt = database.prepare(`
    INSERT INTO reservas (
      codigo,
      huesped,
      alojamiento,
      noches,
      tarifa_noche,
      total,
      codigo_confirmacion
    ) VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  return {
    findAll() {
      return selectAllStmt.all();
    },

    findByCodigo(codigo) {
      return selectByCodigoStmt.get(codigo);
    },

    create(reserva) {
      insertStmt.run(
        reserva.codigo,
        reserva.huesped,
        reserva.alojamiento,
        reserva.noches,
        reserva.tarifa_noche,
        reserva.total,
        reserva.codigo_confirmacion
      );
      return selectByCodigoStmt.get(reserva.codigo);
    }
  };
}

export default createReservaRepository();
