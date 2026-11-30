import { DatabaseInterface } from '@hocuspocus/server';
import { pool } from './database';

export class PostgresPersistence implements DatabaseInterface {
  async fetch({ documentName }: { documentName: string }): Promise<Uint8Array | null> {
    const res = await pool.query('SELECT data FROM documents WHERE name = $1', [documentName]);
    if (res.rows.length > 0 && res.rows[0].data) {
      return new Uint8Array(res.rows[0].data);
    }
    return null;
  }

  async store({ documentName, state }: { documentName: string; state: Uint8Array }): Promise<void> {
    await pool.query(
      `INSERT INTO documents (name, data, updated_at) VALUES ($1, $2, NOW()) 
       ON CONFLICT (name) DO UPDATE SET data = $2, updated_at = NOW()`,
      [documentName, Buffer.from(state)]
    );
  }
}
