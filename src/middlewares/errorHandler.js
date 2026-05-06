function errorHandler(err, req, res, next) {
  console.error('Hata yakalandı:', err);

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Beklenmeyen bir hata oluştu.';

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV !== 'production' && { stack: err.stack })
  });
}

module.exports = errorHandler;
