export function errorHandler(err, req, res, next) {
  if (err.code === 11000) {
    return res.status(400).json({ message: "Email already registered" });
  }
  const status = err.statusCode || 500;
  const message = err.message || "Server Error";
  console.error(err);
  res.status(status).json({ message });
}
