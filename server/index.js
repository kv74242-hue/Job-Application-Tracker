import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { Pool } from 'pg';

const app = express();
const PORT = process.env.PORT || 5000;

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
});

app.use(cors());
app.use(express.json());

//GET /api/applications here
app.get('/api/applications', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM applications ORDER BY created_at DESC',
        );
        return res.status(200).json(result.rows);
    } catch (error) {
        console.error('Failed to fetch applications:', error);
        return res.status(500).json({ error: 'Failed to fetch applications' });
    }
});

//POST /api/applications here
app.post('/api/applications', async (req, res) => {
    const { company, role, status, applied_date, salary, job_url, notes } = req.body

    if (!company || !role) {
        return res.status(400).json({ error: 'Company and role are required!!' })
    }

    try {
        const result = await pool.query(`
               INSERT INTO applications(company,role,status,applied_date,salary,job_url,notes)
               VALUES ($1,$2, COALESCE($3,'applied'), COALESCE($4,CURRENT_DATE),
                COALESCE($5,''),COALESCE($6,''),COALESCE($7,''))
                RETURNING *`,
            [company, role, status, applied_date, salary, job_url, notes],
        )
        return res.status(201).json(result.rows[0])
    } catch (error) {
        console.log('Failed to create applicaiton', error)
        return res.status(500).json({ error: 'Failed to fetch applications' })
    }
})

//PATCH /api/applications here
app.patch('/api/applications/:id', async (req, res) => {
    const { id } = req.params;
    const { company, role, status, applied_date, salary, job_url, notes } = req.body;

    try {
        const result = await pool.query(
            `UPDATE applications
       SET company = COALESCE($1, company),
           role = COALESCE($2, role),
           status = COALESCE($3, status),
           applied_date = COALESCE($4, applied_date),
           salary = COALESCE($5, salary),
           job_url = COALESCE($6, job_url),
           notes = COALESCE($7, notes)
       WHERE id = $8
       RETURNING *`,
            [company, role, status, applied_date, salary, job_url, notes, id],
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Application not found' });
        }

        return res.status(200).json(result.rows[0]);
    } catch (err) {
        console.error('Failed to update application:', err);
        if (err.code === '22P02') {
            return res.status(400).json({ error: 'Invalid application ID' });
        }
        return res.status(500).json({ error: 'Failed to update application' });
    }
});

//DELETE /api/applications here
app.delete('/api/applications/:id', async (req, res) => {
    const { id } = req.params;
    

    try {
        const result = await pool.query(
       `DELETE FROM applications 
        WHERE id = $1
        RETURNING *`,
        [id],
        )

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Application not found' })
        }
        return res.status(204).send()
    } catch (err) {
        console.error('Failed to delete application', err)
        if (err.code === '22P02') {
            return res.status(400).json({ error: 'Invalid application ID' })
        }
        return res.status(500).json({ error: 'Failed to delete application' })
    }
})

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});