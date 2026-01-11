/**
 * ============================================
 * MODELO TASK (Tarefa) - Mongoose Schema
 * ============================================
 * 
 * Este ficheiro define a estrutura dos documentos
 * de tarefas na base de dados MongoDB.
 * 
 * Um Schema no Mongoose define:
 * - Os campos do documento
 * - Os tipos de dados
 * - Validações
 * - Valores padrão
 */

const mongoose = require('mongoose');

/**
 * Schema da Tarefa
 * 
 * Define a estrutura de cada tarefa na base de dados:
 * - title: O texto da tarefa (obrigatório)
 * - completed: Estado de conclusão (padrão: false)
 * 
 * O timestamps: true adiciona automaticamente:
 * - createdAt: Data de criação
 * - updatedAt: Data da última atualização
 */
const taskSchema = new mongoose.Schema(
    {
        // Campo título - obrigatório
        title: {
            type: String,          // Tipo de dado: String
            required: [true, 'O título da tarefa é obrigatório'], // Validação com mensagem personalizada
            trim: true,            // Remove espaços no início e fim
            minlength: [1, 'O título deve ter pelo menos 1 caractere'],
            maxlength: [200, 'O título não pode exceder 200 caracteres']
        },
        
        // Campo de estado - opcional com valor padrão
        completed: {
            type: Boolean,         // Tipo de dado: Boolean
            default: false         // Valor padrão: não concluída
        }
    },
    {
        // Opções do Schema
        timestamps: true,          // Adiciona createdAt e updatedAt automaticamente
        versionKey: false          // Remove o campo __v
    }
);

/**
 * Método virtual para formatar a resposta JSON
 * 
 * Transforma _id em id para melhor compatibilidade
 * com o frontend
 */
taskSchema.set('toJSON', {
    transform: (document, returnedObject) => {
        returnedObject.id = returnedObject._id.toString();
        delete returnedObject._id;
    }
});

// Cria o modelo a partir do schema
const Task = mongoose.model('Task', taskSchema);

// Exporta o modelo para ser usado noutros ficheiros
module.exports = Task;
