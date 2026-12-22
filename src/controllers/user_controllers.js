import { criarUsuario } from "../services/user_service.js";



export async function criarUsuario(req, res) {
    try{
        const usuario = await criarUsuario(req.body);

        return res.status(201).json({
            success: true,
            message: "Usuário cadastrado com sucesso.",
            data: usuario,
        });
    }catch (error){
        console.log('Erro ao cadastrar usuário', error);

        if (error.code === "P2002"){
            return res.status(409).json({
                success: false,
                message: 'Este e-mail já está cadastrado',
            });
        }

        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.statusCode
            ? error.message 
            : 'Erro interno ao cadastrar usuário',
        });
    }
}


