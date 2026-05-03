import rateLimit from 'express-rate-limit';
import { AppError } from './errorHandler.js';

export const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: new AppError('Too many requests, please try again later', 429),
  standardHeaders: true,
  legacyHeaders: false,
});

export const corsMiddleware = (req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');

  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
};
