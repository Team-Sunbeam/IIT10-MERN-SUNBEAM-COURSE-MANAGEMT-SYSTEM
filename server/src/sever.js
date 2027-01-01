import { app } from './app.js';
import { pool } from './config/db.js';

const port = Number(process.env.PORT ?? 4444);

try {
  await pool.query('SELECT 1');
  console.log('MySQL connected');
} catch (err) {
  console.error('MySQL connection failed:', err.message);
  process.exit(1);
}

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});