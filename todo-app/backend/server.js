/**
 * ============================================
 * SERVIDOR - Ponto de Entrada da Aplicação
 * ============================================
 * 
 * Este é o ficheiro principal que:
 * 1. Carrega as variáveis de ambiente
 * 2. Conecta à base de dados
 * 3. Inicia o servidor HTTP
 * 
 * Separamos o servidor (server.js) da configuração
 * do Express (app.js) para:
 * - Facilitar testes unitários
 * - Melhor organização do código
 * - Separação de responsabilidades
 */

// Carrega as variáveis de ambiente do ficheiro .env
// DEVE ser a primeira coisa a ser executada
require('dotenv').config();

// Importa a aplicação Express configurada
const app = require('./src/app');

// Importa a função de conexão à base de dados
const connectDB = require('./src/config/database');

// Define a porta do servidor (do .env ou padrão 5000)
const PORT = process.env.PORT || 5000;

/**
 * Função principal para iniciar o servidor
 * 
 * Usa uma IIFE (Immediately Invoked Function Expression)
 * assíncrona para permitir o uso de await
 */
const startServer = async () => {
    try {
        // 1. Conecta à base de dados MongoDB
        console.log('🔄 A conectar à base de dados...');
        await connectDB();
        
        // 2. Inicia o servidor HTTP
        app.listen(PORT, () => {
            console.log('');
            console.log('============================================');
            console.log('🚀 SERVIDOR TO-DO LIST INICIADO');
            console.log('============================================');
            console.log(`📡 Ambiente: ${process.env.NODE_ENV || 'development'}`);
            console.log(`🌐 URL: http://localhost:${PORT}`);
            console.log(`📋 API Tasks: http://localhost:${PORT}/api/tasks`);
            console.log('============================================');
            console.log('');
        });
    } catch (error) {
        console.error('❌ Erro ao iniciar o servidor:', error.message);
        process.exit(1);
    }
};

// Inicia o servidor
startServer();

/**
 * Tratamento de erros não capturados
 * 
 * Estes handlers capturam erros que escapam ao
 * tratamento normal da aplicação
 */

// Erro de promessa não tratada
process.on('unhandledRejection', (error) => {
    console.error('❌ Unhandled Rejection:', error.message);
    process.exit(1);
});

// Erro fatal não capturado
process.on('uncaughtException', (error) => {
    console.error('❌ Uncaught Exception:', error.message);
    process.exit(1);
});
