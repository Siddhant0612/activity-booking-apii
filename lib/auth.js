// lib/auth.js
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "change-me";

export function getTokenFromHeader(req) {
  const auth = req.headers.get("authorization") || "";
  if (!auth) return null;
  const [scheme, token] = auth.split(" ");
  if (scheme !== "Bearer") return null;
  return token;
}

export function verifyToken(req) {
  const token = getTokenFromHeader(req);
  if (!token) return null;
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    return payload; // e.g. { userId: 1, iat:, exp: }
  } catch (err) {
    return null;
  }
}
