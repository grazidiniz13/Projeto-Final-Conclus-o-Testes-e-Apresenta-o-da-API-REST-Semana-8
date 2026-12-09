import { Router } from "express";
import { autenticarToken } from "../middlewares/authMiddleware.js";
import { exigirPerfil } from "../middlewares/roleMiddleware.js";
import { buscarPorId, removerUsuarioPorId } from "../data/usuariosStore.js";
const router = Router();
router.get("/perfil", autenticarToken, (req, res) => {
  const usuario = buscarPorId(req.usuario.id);
  if (!usuario) return res.status(404).json({ erro: "Usuario nao encontrado" });
  return res.status(200).json({ id: usuario.id, nome: usuario.nome, email: usuario.email, perfil: usuario.perfil });
});
router.delete("/usuarios/:id", autenticarToken, exigirPerfil("admin"), (req, res) => {
  const idAlvo = Number(req.params.id);
  if (Number.isNaN(idAlvo)) return res.status(400).json({ erro: "ID invalido" });
  const removido = removerUsuarioPorId(idAlvo);
  if (!removido) return res.status(404).json({ erro: "Usuario nao encontrado" });
  return res.status(200).json({ mensagem: "Usuario removido com sucesso" });
});
export default router;
