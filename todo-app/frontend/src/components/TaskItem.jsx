/**
 * ============================================
 * COMPONENTE: TaskItem
 * ============================================
 * 
 * Representa uma única tarefa na lista.
 * 
 * Props:
 * - task: Objeto com os dados da tarefa
 * - onToggle: Função para alternar estado completed
 * - onDelete: Função para eliminar a tarefa
 * 
 * Este componente demonstra:
 * - Composição de componentes
 * - Renderização condicional
 * - Tratamento de eventos
 */

import { FiCheck, FiTrash2, FiCircle } from 'react-icons/fi';

/**
 * Componente que representa um item de tarefa
 * 
 * @param {Object} props - Propriedades do componente
 * @param {Object} props.task - Dados da tarefa
 * @param {Function} props.onToggle - Callback para alternar estado
 * @param {Function} props.onDelete - Callback para eliminar
 */
const TaskItem = ({ task, onToggle, onDelete }) => {
    return (
        <li className={`
            flex items-center gap-4 p-4 bg-white rounded-lg shadow-sm
            border-l-4 transition-all duration-300 animate-fade-in
            hover:shadow-md group
            ${task.completed 
                ? 'border-l-green-500 bg-green-50/50' 
                : 'border-l-blue-500 hover:border-l-blue-600'
            }
        `}>
            {/* Botão de toggle (marcar como concluída) */}
            <button
                onClick={() => onToggle(task.id)}
                className={`
                    w-8 h-8 rounded-full flex items-center justify-center
                    transition-all duration-200 flex-shrink-0
                    ${task.completed
                        ? 'bg-green-500 text-white hover:bg-green-600'
                        : 'border-2 border-gray-300 text-gray-400 hover:border-blue-500 hover:text-blue-500'
                    }
                `}
                title={task.completed ? 'Marcar como pendente' : 'Marcar como concluída'}
            >
                {task.completed ? (
                    <FiCheck className="w-5 h-5" />
                ) : (
                    <FiCircle className="w-5 h-5" />
                )}
            </button>

            {/* Título da tarefa */}
            <span className={`
                flex-1 text-lg transition-all duration-200
                ${task.completed 
                    ? 'line-through text-gray-400' 
                    : 'text-gray-700'
                }
            `}>
                {task.title}
            </span>

            {/* Data de criação (opcional) */}
            <span className="text-xs text-gray-400 hidden sm:block">
                {new Date(task.createdAt).toLocaleDateString('pt-PT', {
                    day: '2-digit',
                    month: 'short'
                })}
            </span>

            {/* Botão de eliminar */}
            <button
                onClick={() => onDelete(task.id)}
                className="
                    w-8 h-8 rounded-full flex items-center justify-center
                    text-gray-400 hover:text-red-500 hover:bg-red-50
                    transition-all duration-200 opacity-0 group-hover:opacity-100
                    focus:opacity-100
                "
                title="Eliminar tarefa"
            >
                <FiTrash2 className="w-5 h-5" />
            </button>
        </li>
    );
};

export default TaskItem;
