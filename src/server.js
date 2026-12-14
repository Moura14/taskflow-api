import 'dotenv/config';

import app from './app.js';

import {prisma} from './config/database.js';

const PORT = process.env.PORT || 3000;

async function iniciarServidor() {
    try{
        await prisma.$connect();

        console.log('POSTEGRESQL conectado!');

        app.listen(PORT, () => {
            console.log(`TaskFlow rodando na porta ${PORT}`);
            console.log(`http://localhost:${PORT}/api/health`);
        });
    }catch (error){
        console.error('Erro ao iniciar a aplicação: ', error);
        await prisma.$disconnect();

    process.exit(1);
    }
}

iniciarServidor()