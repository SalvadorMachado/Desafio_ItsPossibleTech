/**
 * ============================================
 * CUSTOM HOOK - useTasks
 * ============================================
 * 
 * Este hook personalizado encapsula toda a lógica
 * de gestão de tarefas, incluindo:
 * - Estado das tarefas
 * - Carregamento inicial
 * - Operações CRUD
 * - Tratamento de erros
 * 
 * Usar hooks personalizados permite:
 * - Reutilizar lógica entre componentes
 * - Separar lógica de negócio da UI
 * - Código mais limpo e testável
 */

import { useState, useEffect, useCallback } from 'react';
import taskService from '../services/taskService';

/**
 * Hook personalizado para gestão de tarefas
 * 
 * @returns {Object} Estados e funções para gerir tarefas
 */
const useTasks = () => {
    // Estado para armazenar a lista de tarefas
    const [tasks, setTasks] = useState([]);
    
    // Estado para indicar carregamento
    const [loading, setLoading] = useState(true);
    
    // Estado para armazenar mensagens de erro
    const [error, setError] = useState(null);

    // Estado para o filtro ativo: 'all' | 'pending' | 'completed'
    const [filter, setFilter] = useState('all');

    /**
     * Carrega todas as tarefas da API
     * 
     * useCallback memoriza a função para evitar
     * recriações desnecessárias
     */
    const fetchTasks = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await taskService.getAll();
            setTasks(data);
        } catch (err) {
            setError(err.message);
            console.error('Erro ao carregar tarefas:', err);
        } finally {
            setLoading(false);
        }
    }, []);

    /**
     * Adiciona uma nova tarefa
     * 
     * @param {string} title - Título da nova tarefa
     * @returns {boolean} true se sucesso, false se erro
     */
    const addTask = async (title) => {
        try {
            setError(null);
            const newTask = await taskService.create(title);
            // Adiciona a nova tarefa no início da lista
            setTasks(prevTasks => [newTask, ...prevTasks]);
            return true;
        } catch (err) {
            setError(err.message);
            console.error('Erro ao criar tarefa:', err);
            return false;
        }
    };

    /**
     * Alterna o estado de conclusão de uma tarefa
     * 
     * @param {string} id - ID da tarefa
     */
    const toggleTask = async (id) => {
        try {
            setError(null);
            // Encontra a tarefa atual
            const task = tasks.find(t => t.id === id);
            if (!task) return;

            // Atualiza na API
            const updatedTask = await taskService.toggleComplete(id, !task.completed);
            
            // Atualiza no estado local
            setTasks(prevTasks =>
                prevTasks.map(t => t.id === id ? updatedTask : t)
            );
        } catch (err) {
            setError(err.message);
            console.error('Erro ao atualizar tarefa:', err);
        }
    };

    /**
     * Remove uma tarefa
     * 
     * @param {string} id - ID da tarefa a remover
     */
    const deleteTask = async (id) => {
        try {
            setError(null);
            await taskService.delete(id);
            // Remove do estado local
            setTasks(prevTasks => prevTasks.filter(t => t.id !== id));
        } catch (err) {
            setError(err.message);
            console.error('Erro ao eliminar tarefa:', err);
        }
    };

    /**
     * Limpa mensagem de erro
     */
    const clearError = () => setError(null);

    /**
     * Carrega as tarefas quando o componente monta
     * 
     * useEffect executa efeitos colaterais após o render
     */
    useEffect(() => {
        fetchTasks();
    }, [fetchTasks]);

    /**
     * Filtra as tarefas com base no filtro ativo
     */
    const filteredTasks = tasks.filter((task) => {
        if (filter === 'pending') return !task.completed;
        if (filter === 'completed') return task.completed;
        return true; // 'all'
    });

    // Contadores para os badges dos filtros
    const counts = {
        all: tasks.length,
        pending: tasks.filter((t) => !t.completed).length,
        completed: tasks.filter((t) => t.completed).length,
    };

    // Retorna todos os estados e funções necessárias
    return {
        tasks: filteredTasks,
        allTasks: tasks,
        loading,
        error,
        addTask,
        toggleTask,
        deleteTask,
        refreshTasks: fetchTasks,
        clearError,
        filter,
        setFilter,
        counts,
    };
};

export default useTasks;
