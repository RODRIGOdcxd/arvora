import { Router } from "express";
import bcrypt from "bcrypt";
import { generarToken } from "../utils/jwt";

const router = Router();

// Simulación de base de datos
const usuarios: any[] = [];

router.post("/register", async (req, res) => {
  const { email, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  usuarios.push({ email, password: hashed });
  res.json({ mensaje: "Usuario registrado" });
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const usuario = usuarios.find(u => u.email === email);
  if (!usuario) return res.status(401).json({ error: "Credenciales inválidas" });

  const valido = await bcrypt.compare(password, usuario.password);
  if (!valido) return res.status(401).json({ error: "Credenciales inválidas" });

  const token = generarToken({ email });
  res.json({ token });
});

export default router;