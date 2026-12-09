const usuarios = [];
export function listarUsuarios() { return usuarios; }
export function buscarPorEmail(email) { return usuarios.find((u) => u.email === email); }
export function buscarPorId(id) { return usuarios.find((u) => u.id === id); }
export function criarUsuario(dados) { const novo = { id: usuarios.length + 1, ...dados }; usuarios.push(novo); return novo; }
export function removerUsuarioPorId(id) { const idx = usuarios.findIndex((u) => u.id === id); if (idx === -1) return false; usuarios.splice(idx, 1); return true; }
