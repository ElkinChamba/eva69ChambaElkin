import { DatabaseSync } from 'node:sqlite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const defaultDbPath = path.resolve(__dirname, '../../reservas.db');

export function createDatabase(dbPath = process.env.DB_PATH || defaultDbPath) {
  const db = new DatabaseSync(dbPath);
  db.exec(`
    CREATE TABLE IF NOT EXISTS reservas (
      codigo TEXT PRIMARY KEY,
      huesped TEXT NOT NULL,
      alojamiento TEXT NOT NULL,
      noches INTEGER NOT NULL CHECK (noches > 0),
      tarifa_noche REAL NOT NULL CHECK (tarifa_noche >= 0),
      total REAL NOT NULL CHECK (total >= 0),
      codigo_confirmacion TEXT NOT NULL
    )
  `);
  return db;
}

const db = createDatabase();

export default db;
