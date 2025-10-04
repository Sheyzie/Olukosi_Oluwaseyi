function responseWrapper(req, res, next) {
  res.success = (data, status = 200, meta = null) => res.status(status).json({ success: true, data, meta, error: null });
  res.fail = (error, status = 400) => res.status(status).json({ success: false, data: null, error });
  next();
}


module.exports = responseWrapper;