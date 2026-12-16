import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';


import {prisma} from '../config/database.js';


export async function login(req, res){
    try{
        const {email, password} = req.body;

        if(typeof email !== "string" || typeof password !== "string" || !email.trim() || !password){
            return res.status(400).json({
                success: false,
                message: 'E-mail e senha são obrigatórios'
            })
        }

        const emailNormalizado = email.trim().toLowerCase();

        const user = await prisma.user.findUnique({
            where: { email: emailNormalizado }
        });

        if (!user){
            return res.status(401).json({
                success: false,
                message: 'E-mail ou senha inválidos'
            });
        }

        const senhaValida = await bcrypt.compare(
            password,
            user.passwordHash
        );

        if(!senhaValida){
            return res.status(401).json({
                success: false,
                message: 'E-mail ou senha inválidos'
            });
        }

        const jwtSecret = process.env.JWT_SECRET;
        if (!jwtSecret) {
            throw new Error("JWT_SECRET não está configurado.");
        }

        const token = jwt.sign(
            {
                sub: user.id,
                email: user.email
            },
            jwtSecret,
            {
                expiresIn: process.env.JWT_EXPIRES_IN || "1d"
            }
        );

        return res.status(200).json({
            success: true,
            message: "Login realizado com sucesso.",
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Erro no login:", error);

        return res.status(500).json({
            success: false,
            message: "Erro interno ao realizar login."
        });
    }
}
