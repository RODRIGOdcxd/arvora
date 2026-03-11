import { Request, Response, NextFunction } from "express";
import { verificarToken } from "../utils/jwt";

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const header = req.headers["authorization"];
  if (!header) return res.status(401).json({ error: "Token requerido" });

  const token = header.split(" ")[1]; // formato: Bearer <token>
  const decoded = verificarToken(token);

  if (!decoded) return res.status(401).json({ error: "Token inválido o expirado" });

  // Guardamos el payload en la request para usarlo en rutas
  (req as any).user = decoded;
  next();
};