import { readdir, readFile } from 'node:fs/promises';
import mysql from 'mysql2/promise';
import { dbConfig } from '../src/config/db.js';

const folder = new URL('./migrations/', import.meta.url);
const database = process.env.DB_NAME;

const connection = await mysql.createConnection({
  ...dbConfig,
  multipleStatements: true,
});

try {
  await connection.query('CREATE DATABASE IF NOT EXISTS ??', [database]);
  await connection.query('USE ??', [database]);
  await connection.query(`
    CREATE TABLE IF NOT EXISTS migrations (
      name VARCHAR(255) PRIMARY KEY,
      applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`);

  const [rows] = await connection.query('SELECT name FROM migrations');
  const applied = new Set(rows.map((row) => row.name));
  const files = (await readdir(folder))
    .filter((name) => name.endsWith('.sql'))
    .sort();

  for (const name of files) {
    if (applied.has(name)) continue;
    const sql = await readFile(new URL(name, folder), 'utf8');
    await connection.query(sql);
    await connection.query('INSERT INTO migrations (name) VALUES (?)', [name]);
    console.log(`Applied ${name}`);
  }
  console.log('Database is up to date');
} catch (err) {
  console.error('Migration failed:', err.message);
  process.exitCode = 1;
} finally {
  await connection.end();
}