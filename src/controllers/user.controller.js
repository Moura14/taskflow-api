
import { criarUsuario } from "../services/user.service.js";
import { prisma } from "../config/database.js";

export async function cadastrarUsuario(req, res) {
  try {
    const usuario = await criarUsuario(req.body);

    return res.status(201).json({
      success: true,
      message: "Usuário cadastrado com sucesso.",
      data: usuario,
    });

  } catch (error) {
    console.error("Erro ao cadastrar usuário:", error);

    if (error.code === "P2002") {
      return res.status(409).json({
        success: false,
        message: "Este e-mail já está cadastrado.",
      });
    }

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.statusCode
        ? error.message
        : "Erro interno ao cadastrar usuário.",
    });
  }
}


export async function listarUsuario(req, res){
    try{
        const usuarioId = req.user.sub;

        const usuario = await prisma.user.findUnique({
            where: {
                id: usuarioId
            },
            select: {
                id: true,
                name: true,
                email: true,
                createdAt: true
            }
        });

        if(!usuario){
            return res.status(404).json({
                mensagem: 'Usuário não encontrado'
            });
        }

        return res.status(200).json({
            mensagem: 'Dados do usuário encontrados.',
            usuario
        });
    }catch(error){
        console.log('Erro ao buscar usuário: ', error);

        return res.status(500).json({
            mensagem: 'Erro interno ao buscar usuário.'
        });
    }
}
