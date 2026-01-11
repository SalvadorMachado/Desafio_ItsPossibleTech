/**
 * ============================================
 * CONFIGURAÇÃO DA BASE DE DADOS - MongoDB
 * ============================================
 * 
 * Este ficheiro é responsável por estabelecer a conexão
 * com a base de dados MongoDB usando o Mongoose.
 * 
 * O Mongoose é uma biblioteca ODM (Object Document Mapper)
 * que facilita a interação com o MongoDB através de schemas
 * e modelos.
 */

const mongoose = require('mongoose');

/**
 * Função assíncrona para conectar à base de dados
 * 
 * Usa async/await para gerir a conexão de forma limpa.
 * A URI de conexão vem das variáveis de ambiente (.env)
 */
const connectDB = async () => {
    try {
        // Tenta estabelecer conexão com o MongoDB
        const conn = await mongoose.connect(process.env.MONGODB_URI);
        
        console.log(`✅ MongoDB Conectado: ${conn.connection.host}`);
        console.log(`📦 Base de dados: ${conn.connection.name}`);
    } catch (error) {
        // Se houver erro, mostra a mensagem e termina o processo
        console.error(`❌ Erro ao conectar ao MongoDB: ${error.message}`);
        process.exit(1); // Código 1 indica erro
    }
};

// Exporta a função para ser usada noutros ficheiros
module.exports = connectDB;
