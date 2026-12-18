import { Pool } from 'pg';
require('dotenv').config()
const { Pool } = require('db')

const pool = new Pool({
  connectionString : process.env.DATABASE_URL,
});

const sql = `
CREATE TABLE IF NOT EXISTS applications (
id UUID PRIMARY KEY DEFAULT get_random_uuid(),
company TEXT NOT NULL,
role TEXT NOT NULL,
status TEXT NOT NULL DEFAULT 'applied',
appliedDate DATE NOT NULL DEFAULT CURRENT_DATE,
salary TEXT DEFAULT '',
job_url TEXT DEFAULT '',
notes TEXT DEFAULT '',
created_at TIMESTAMP DEFAULT NOW()
)
`

async function main() {
    try{
        await pool.query(sql);
        console.log('Connected to Neon and ensured application table exists')
    } catch(err) {
        console.log('Database setup failed: ', err.message)
    } finally {
        await pool.end()
    }
}

main()