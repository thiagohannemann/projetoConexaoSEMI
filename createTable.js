import { title } from 'process';
import {sql } from './sql.js';

async function criarTabela(){

    try{
        await sql`

            CREATE TABLE IF NOT EXISTS videos(
                    id UUID PRIMARY KEY,
                    title TEXT NOT NULL,
                    description TEXT NOT NULL,
                    duration INTEREGER NOT NULL
                );
            `;
            console.log("Tabela 'videos' criada com sucesso!");

    }catch(err){
        console.log("Erro ao criar a tabela 'videos' :",err);

    }finally{
        process.exit();
    }
}