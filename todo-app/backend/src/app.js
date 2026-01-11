/**
 * ============================================
 * CONFIGURAÇÃO DA APLICAÇÃO EXPRESS
 * ============================================
 * 
 * Este ficheiro configura o Express e todos os middlewares.
 * Separamos a configuração do servidor (server.js) para
 * facilitar os testes e manter o código organizado.
 * 
 * Middlewares configurados:
 * - CORS: Permite pedidos de outras origens (frontend)
 * - JSON Parser: Converte o corpo dos pedidos em JSON
 * - URL Encoded: Processa dados de formulários
 */

const express = require('express');
const cors = require('cors');

// Importa as rotas
const taskRoutes = require('./routes/taskRoutes');

// Cria a instância do Express
const app = express();

/**
 * ============================================
 * MIDDLEWARES
 * ============================================
 */

// CORS - Cross-Origin Resource Sharing
// Permite que o frontend (outra porta/domínio) aceda à API
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173', // URL do Vite
    credentials: true,
    methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// Parser JSON - converte req.body em objeto JavaScript
app.use(express.json());

// Parser URL Encoded - processa dados de formulários HTML
app.use(express.urlencoded({ extended: true }));

/**
 * ============================================
 * ROTAS
 * ============================================
 */

// Rota de teste/health check
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: '🚀 API To-Do List está a funcionar!',
        version: '1.0.0',
        endpoints: {
            tasks: '/api/tasks'
        }
    });
});

// Rotas da API de tarefas
// Todas as rotas de tarefas começam com /api/tasks
app.use('/api/tasks', taskRoutes);

/**
 * ============================================
 * TRATAMENTO DE ERROS
 * ============================================
 */

// Middleware para rotas não encontradas (404)
app.use((req, res, next) => {
    res.status(404).json({
        success: false,
        message: `Rota não encontrada: ${req.method} ${req.originalUrl}`
    });
});

// Middleware global de tratamento de erros
app.use((error, req, res, next) => {
    console.error('Erro:', error);
    
    res.status(error.statusCode || 500).json({
        success: false,
        message: error.message || 'Erro interno do servidor',
        ...(process.env.NODE_ENV === 'development' && { stack: error.stack })
    });
});

// Exporta a aplicação configurada
module.exports = app;
