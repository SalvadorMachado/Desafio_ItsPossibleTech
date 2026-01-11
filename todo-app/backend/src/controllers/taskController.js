/**
 * ============================================
 * CONTROLLER DE TAREFAS
 * ============================================
 * 
 * Os controllers contêm a lógica de negócio da aplicação.
 * Cada função corresponde a uma operação CRUD:
 * - Create (criar)
 * - Read (ler)
 * - Update (atualizar)
 * - Delete (eliminar)
 * 
 * Os controllers recebem os pedidos HTTP, processam
 * os dados e devolvem as respostas apropriadas.
 */

const Task = require('../models/Task');

/**
 * @desc    Obter todas as tarefas
 * @route   GET /api/tasks
 * @access  Public
 * 
 * Lista todas as tarefas ordenadas por data de criação
 * (mais recentes primeiro)
 */
const getTasks = async (req, res) => {
    try {
        // Busca todas as tarefas, ordenadas por data de criação (descendente)
        const tasks = await Task.find().sort({ createdAt: -1 });
        
        // Responde com sucesso (200) e a lista de tarefas
        res.status(200).json({
            success: true,
            count: tasks.length,
            data: tasks
        });
    } catch (error) {
        // Em caso de erro, responde com erro do servidor (500)
        res.status(500).json({
            success: false,
            message: 'Erro ao buscar tarefas',
            error: error.message
        });
    }
};

/**
 * @desc    Criar uma nova tarefa
 * @route   POST /api/tasks
 * @access  Public
 * 
 * Recebe o título da tarefa no corpo do pedido
 * e cria um novo documento na base de dados
 */
const createTask = async (req, res) => {
    try {
        // Extrai o título do corpo do pedido
        const { title } = req.body;
        
        // Validação: verifica se o título foi fornecido
        if (!title || title.trim() === '') {
            return res.status(400).json({
                success: false,
                message: 'O título da tarefa é obrigatório'
            });
        }
        
        // Cria a nova tarefa na base de dados
        const task = await Task.create({ title: title.trim() });
        
        // Responde com sucesso (201 - Created) e a tarefa criada
        res.status(201).json({
            success: true,
            message: 'Tarefa criada com sucesso',
            data: task
        });
    } catch (error) {
        // Erro de validação do Mongoose
        if (error.name === 'ValidationError') {
            return res.status(400).json({
                success: false,
                message: 'Erro de validação',
                error: error.message
            });
        }
        
        // Outros erros
        res.status(500).json({
            success: false,
            message: 'Erro ao criar tarefa',
            error: error.message
        });
    }
};

/**
 * @desc    Atualizar estado de uma tarefa (toggle completed)
 * @route   PATCH /api/tasks/:id
 * @access  Public
 * 
 * Permite marcar uma tarefa como concluída ou não concluída.
 * Também permite atualizar o título se fornecido.
 */
const updateTask = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, completed } = req.body;
        
        // Procura a tarefa pelo ID
        const task = await Task.findById(id);
        
        // Verifica se a tarefa existe
        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Tarefa não encontrada'
            });
        }
        
        // Prepara os dados para atualização
        const updateData = {};
        
        // Atualiza o título se fornecido
        if (title !== undefined) {
            updateData.title = title.trim();
        }
        
        // Atualiza o estado completed se fornecido
        if (completed !== undefined) {
            updateData.completed = completed;
        }
        
        // Atualiza a tarefa na base de dados
        // new: true - retorna o documento atualizado
        // runValidators: true - executa as validações do schema
        const updatedTask = await Task.findByIdAndUpdate(
            id,
            updateData,
            { new: true, runValidators: true }
        );
        
        res.status(200).json({
            success: true,
            message: 'Tarefa atualizada com sucesso',
            data: updatedTask
        });
    } catch (error) {
        // Erro de ID inválido
        if (error.name === 'CastError') {
            return res.status(400).json({
                success: false,
                message: 'ID de tarefa inválido'
            });
        }
        
        res.status(500).json({
            success: false,
            message: 'Erro ao atualizar tarefa',
            error: error.message
        });
    }
};

/**
 * @desc    Eliminar uma tarefa
 * @route   DELETE /api/tasks/:id
 * @access  Public
 * 
 * Remove permanentemente uma tarefa da base de dados
 */
const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;
        
        // Procura e elimina a tarefa
        const task = await Task.findByIdAndDelete(id);
        
        // Verifica se a tarefa existia
        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Tarefa não encontrada'
            });
        }
        
        res.status(200).json({
            success: true,
            message: 'Tarefa eliminada com sucesso',
            data: task
        });
    } catch (error) {
        // Erro de ID inválido
        if (error.name === 'CastError') {
            return res.status(400).json({
                success: false,
                message: 'ID de tarefa inválido'
            });
        }
        
        res.status(500).json({
            success: false,
            message: 'Erro ao eliminar tarefa',
            error: error.message
        });
    }
};

// Exporta todas as funções do controller
module.exports = {
    getTasks,
    createTask,
    updateTask,
    deleteTask
};
