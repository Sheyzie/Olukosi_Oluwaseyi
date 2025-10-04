function errorHandler(err, req, res, next) {
  console.error(err);
  if (res.fail) return res.fail({ message: err.message || 'Internal error' }, err.status || 500);
  res.status(500).json({ success: false, error: err.message });
}


module.exports = errorHandler;