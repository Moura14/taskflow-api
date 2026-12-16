
import bcrypt from "bcrypt";
import { prisma } from "../config/database.js";

export async function criarUsuario(dados) {
  const { name, email, password } = dados;

  if (!name || !email || !password) {
    const error = new Error("Nome, e-mail e senha são obrigatórios.");
    error.statusCode = 400;
    throw error;
  }

  if (name.trim().length < 2) {
    const error = new Error("O nome deve ter pelo menos 2 caracteres.");
    error.statusCode = 400;
    throw error;
  }

  if (password.length < 8) {
    const error = new Error("A senha deve ter pelo menos 8 caracteres.");
    error.statusCode = 400;
    throw error;
  }

  const emailNormalizado = email.trim().toLowerCase();

  const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailNormalizado);

  if (!emailValido) {
    const error = new Error("E-mail inválido.");
    error.statusCode = 400;
    throw error;
  }

  const passwordHash = await bcrypt.hash(password, 12);

  const usuario = await prisma.user.create({
    data: {
      name: name.trim(),
      email: emailNormalizado,
      passwordHash,
    },
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true,
    },
  });

  return usuario;
}
