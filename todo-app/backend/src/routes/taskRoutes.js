/**
 * ============================================
 * ROTAS DE TAREFAS
 * ============================================
 * 
 * Este ficheiro define as rotas da API para as tarefas.
 * Cada rota está associada a um método HTTP e a um controller.
 * 
 * Estrutura RESTful:
 * - GET    /api/tasks     → Listar todas as tarefas
 * - POST   /api/tasks     → Criar nova tarefa
 * - PATCH  /api/tasks/:id → Atualizar tarefa
 * - DELETE /api/tasks/:id → Eliminar tarefa
 */

const express = require('express');
const router = express.Router();

// Importa as funções do controller
const {
    getTasks,
    createTask,
    updateTask,
    deleteTask
} = require('../controllers/taskController');

/**
 * Rotas para /api/tasks
 * 
 * Usamos router.route() para agrupar rotas com o mesmo path
 * mas métodos HTTP diferentes
 */

// Rota base: /api/tasks
router.route('/')
    .get(getTasks)      // GET /api/tasks - Listar tarefas
    .post(createTask);  // POST /api/tasks - Criar tarefa

// Rota com parâmetro: /api/tasks/:id
router.route('/:id')
    .patch(updateTask)   // PATCH /api/tasks/:id - Atualizar tarefa
    .delete(deleteTask); // DELETE /api/tasks/:id - Eliminar tarefa

// Exporta o router para ser usado no app.js
module.exports = router;
