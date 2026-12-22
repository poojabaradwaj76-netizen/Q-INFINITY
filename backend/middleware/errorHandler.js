export function errorHandler(err, _req, res, _next) {
  console.error('[Q-INFINITY API Error]', err);
  const status = err.statusCode || 500;
  res.status(status).json({
    error: err.message || 'Internal server error'
  });
}
