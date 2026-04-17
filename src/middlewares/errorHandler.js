export const errorHandler = (err, req, res, next) => {
  const status = err.statusCode || 500;
  // Mongoose duplicate key
  if (err.code === 11000)
    return res.status(409).json({ message: 'Email already in use' });
  // Mongoose validation
  if (err.name === 'ValidationError')
    return res.status(400).json({ message: Object.values(err.errors).map(e => e.message) });

  res.status(status).json({ message: err.message || 'Server error' });
};