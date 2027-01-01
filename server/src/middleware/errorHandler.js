import { success } from "zod";
import { AppError } from "../utils/AppError.js";

export function notFound (req, res,next){
    next(new AppError(404, `Route not found: ${req.method} ${req.path}`));
}

export function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);

  const statusCode = err.statusCode ?? 500;
  if (statusCode >= 500) console.error(err);

  res.status(statusCode).json({
    success: false,
    message: statusCode >= 500 ? 'Something went wrong' : err.message,
    errors: err.errors ?? [],
  });
}