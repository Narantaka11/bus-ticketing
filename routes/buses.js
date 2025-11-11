import express from 'express';
import pool from '../db/index.js';
const router = express.Router();

// Get semua bus
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM buses ORDER BY id ASC');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

export default router;
