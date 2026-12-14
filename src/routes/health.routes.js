import { Router } from "express";
import { prisma } from "../config/database.js";


const router = Router();


router.get('/health', async (req, res) => {
    try{
        await prisma.$queryRaw`SELECT 1`;

        return res.status(200).json({
            success: true,
            message: "TaskFlow API funcionando!",
            database: "Conectado"
        })
    }catch(error){
        console.error('Erro ao verificar banco:', error);

        return res.status(503).json({
            success: false,
            message: "API disponível, mas banco de dados indisponível.",
            database: "Desconectado",
        });
    }
});


export default router;