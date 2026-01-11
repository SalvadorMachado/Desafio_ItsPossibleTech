/**
 * ============================================
 * COMPONENTE: TaskList
 * ============================================
 * 
 * Lista todas as tarefas.
 * 
 * Props:
 * - tasks: Array de tarefas
 * - onToggle: Função para alternar estado de uma tarefa
 * - onDelete: Função para eliminar uma tarefa
 * - loading: Boolean indicando carregamento
 * 
 * Este componente demonstra:
 * - Renderização de listas com .map()
 * - Uso da prop key para identificação
 * - Estados vazios e de loading
 */

import TaskItem from './TaskItem';
import { FiInbox, FiLoader } from 'react-icons/fi';

/**
 * Componente que renderiza a lista de tarefas
 * 
 * @param {Object} props - Propriedades do componente
 * @param {Array} props.tasks - Lista de tarefas
 * @param {Function} props.onToggle - Callback para alternar estado
 * @param {Function} props.onDelete - Callback para eliminar
 * @param {boolean} props.loading - Estado de carregamento
 */
const TaskList = ({ tasks, onToggle, onDelete, loading }) => {
    // Estado de carregamento
    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-12 text-gray-400">
                <FiLoader className="w-12 h-12 animate-spin mb-4" />
                <p className="text-lg">A carregar tarefas...</p>
            </div>
        );
    }

    // Estado vazio - nenhuma tarefa
    if (!tasks || tasks.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-12 text-gray-400">
                <FiInbox className="w-16 h-16 mb-4" />
                <p className="text-xl font-medium mb-2">Nenhuma tarefa encontrada</p>
                <p className="text-sm">Adiciona a tua primeira tarefa acima!</p>
            </div>
        );
    }

    // Conta tarefas concluídas e pendentes
    const completedCount = tasks.filter(t => t.completed).length;
    const pendingCount = tasks.length - completedCount;

    return (
        <div>
            {/* Resumo das tarefas */}
            <div className="flex gap-4 mb-4 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                    {pendingCount} pendente{pendingCount !== 1 ? 's' : ''}
                </span>
                <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                    {completedCount} concluída{completedCount !== 1 ? 's' : ''}
                </span>
            </div>

            {/* Lista de tarefas */}
            <ul className="space-y-3">
                {tasks.map((task) => (
                    <TaskItem
                        key={task.id}
                        task={task}
                        onToggle={onToggle}
                        onDelete={onDelete}
                    />
                ))}
            </ul>
        </div>
    );
};

export default TaskList;
