import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import { errorHandler, notFound } from './middleware/errorHandler.js';

export const app = express();

app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());

app.get('/test', (req, res) => {
  res.json({
    success: true,
    message: 'Server started successfully',
    data: null,
  });
});

// Add new routes above these two lines.
app.use(notFound);
app.use(errorHandler);