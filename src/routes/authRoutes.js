import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { buscarPorEmail, criarUsuario } from "../data/usuariosStore.js";
const router = Router();
router.post("/register", async (req, res) => {
  const { nome, email, senha, perfil } = req.body;
  if (!nome || !email || !senha) return res.status(400).json({ erro: "Nome, email e senha sao obrigatorios" });
  const emailNormalizado = String(email).trim().toLowerCase();
  if (buscarPorEmail(emailNormalizado)) return res.status(409).json({ erro: "E-mail ja cadastrado" });
  const perfilValido = perfil === "admin" ? "admin" : "comum";
  const senhaHash = await bcrypt.hash(String(senha), 10);
  const usuario = criarUsuario({ nome: String(nome).trim(), email: emailNormalizado, senhaHash, perfil: perfilValido });
  return res.status(201).json({ id: usuario.id, nome: usuario.nome, email: usuario.email, perfil: usuario.perfil });
});
router.post("/login", async (req, res) => {
  const { email, senha } = req.body;
  if (!email || !senha) return res.status(400).json({ erro: "Email e senha sao obrigatorios" });
  const emailNormalizado = String(email).trim().toLowerCase();
  const usuario = buscarPorEmail(emailNormalizado);
  if (!usuario) return res.status(401).json({ erro: "Credenciais invalidas" });
  const senhaConfere = await bcrypt.compare(String(senha), usuario.senhaHash);
  if (!senhaConfere) return res.status(401).json({ erro: "Credenciais invalidas" });
  const token = jwt.sign({ id: usuario.id, perfil: usuario.perfil }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || "1h" });
  return res.status(200).json({ token });
});
export default router;
