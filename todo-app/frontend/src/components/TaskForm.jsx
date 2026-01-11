/**
 * ============================================
 * COMPONENTE: TaskForm
 * ============================================
 * 
 * Formulário para adicionar novas tarefas.
 * 
 * Props:
 * - onAddTask: Função callback para adicionar tarefa
 * 
 * Este componente demonstra:
 * - Gestão de estado local com useState
 * - Formulários controlados em React
 * - Validação básica de input
 */

import { useState } from 'react';
import { FiPlus } from 'react-icons/fi';

/**
 * Componente de formulário para criar tarefas
 * 
 * @param {Object} props - Propriedades do componente
 * @param {Function} props.onAddTask - Callback executado ao submeter
 */
const TaskForm = ({ onAddTask }) => {
    // Estado para o valor do input
    const [title, setTitle] = useState('');
    
    // Estado para controlar se está a submeter
    const [isSubmitting, setIsSubmitting] = useState(false);

    /**
     * Handler para submissão do formulário
     * 
     * @param {Event} e - Evento de submit
     */
    const handleSubmit = async (e) => {
        // Previne o reload da página
        e.preventDefault();
        
        // Validação: não permite títulos vazios
        if (!title.trim()) return;
        
        setIsSubmitting(true);
        
        // Chama a função do pai para adicionar a tarefa
        const success = await onAddTask(title.trim());
        
        // Se sucesso, limpa o input
        if (success) {
            setTitle('');
        }
        
        setIsSubmitting(false);
    };

    return (
        <form onSubmit={handleSubmit} className="mb-6">
            <div className="flex gap-3">
                {/* Input para o título da tarefa */}
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Adicionar nova tarefa..."
                    className="input-field flex-1"
                    disabled={isSubmitting}
                    maxLength={200}
                    autoFocus
                />
                
                {/* Botão de submissão */}
                <button
                    type="submit"
                    disabled={!title.trim() || isSubmitting}
                    className="btn-primary flex items-center gap-2 disabled:opacity-50 
                               disabled:cursor-not-allowed disabled:transform-none"
                >
                    <FiPlus className="w-5 h-5" />
                    <span className="hidden sm:inline">
                        {isSubmitting ? 'A adicionar...' : 'Adicionar'}
                    </span>
                </button>
            </div>
        </form>
    );
};

export default TaskForm;
