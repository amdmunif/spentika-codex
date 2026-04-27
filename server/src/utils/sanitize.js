const sanitizeString = (value) =>
  String(value)
    .replace(/<[^>]*>/g, "")
    .replace(/[<>]/g, "")
    .trim();

export const sanitizeBody = (obj) => {
  if (Array.isArray(obj)) return obj.map((item) => sanitizeBody(item));
  if (obj && typeof obj === "object") {
    return Object.fromEntries(
      Object.entries(obj).map(([key, value]) => [key, sanitizeBody(value)])
    );
  }
  if (typeof obj === "string") return sanitizeString(obj);
  return obj;
};
