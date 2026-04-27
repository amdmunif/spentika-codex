export const notFoundHandler = (_req, res) => {
  res.status(404).json({ message: "Endpoint tidak ditemukan." });
};

export const errorHandler = (err, _req, res, _next) => {
  const status = err.status || 500;
  const message = err.message || "Terjadi kesalahan pada server.";
  res.status(status).json({ message });
};
