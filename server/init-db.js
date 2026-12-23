import 'dotenv/config';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const sql = `
  CREATE TABLE IF NOT EXISTS applications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company TEXT NOT NULL,
    role TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'applied',
    applied_date DATE NOT NULL DEFAULT CURRENT_DATE,
    salary TEXT DEFAULT '',
    job_url TEXT DEFAULT '',
    notes TEXT DEFAULT '',
    created_at TIMESTAMP DEFAULT NOW()
  );
`;

async function main() {
  try {
    await pool.query(sql);
    console.log('Connected to Neon and ensured applications table exists.');
  } catch (err) {
    console.error('Database setup failed:', err.message);
  } finally {
    await pool.end();
  }
}

main();