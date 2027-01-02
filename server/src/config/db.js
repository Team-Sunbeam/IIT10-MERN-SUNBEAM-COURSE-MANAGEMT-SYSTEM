import 'dotenv/config';
import mysql from 'mysql2/promise';

const isLocal = ['localhost', '127.0.0.1'].includes(process.env.DB_HOST);

export const dbConfig = {
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT ?? 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  allowPublicKeyRetrieval: isLocal,
};

export const pool = mysql.createPool({
  ...dbConfig,
  database: process.env.DB_NAME,
  connectionLimit: 10,
  dateStrings: true,
});