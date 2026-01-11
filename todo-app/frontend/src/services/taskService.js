/**
 * ============================================
 * SERVIÇO DE API - Comunicação com o Backend
 * ============================================
 * 
 * Este ficheiro centraliza todas as chamadas à API.
 * Usar um serviço separado traz várias vantagens:
 * - Código mais organizado e reutilizável
 * - Facilita mudanças na URL base da API
 * - Facilita tratamento de erros centralizado
 * - Permite adicionar interceptors (autenticação, logs)
 */

import axios from 'axios';

// URL base da API
// Em desenvolvimento: usa o proxy do Vite (ver vite.config.js) → /api
// Em produção: define VITE_API_URL (ver .env.example) ou usa fallback para localhost
const API_URL =
    import.meta.env.VITE_API_URL ??
    (import.meta.env.DEV ? '/api' : 'http://localhost:5000/api');

// Cria uma instância do Axios com configurações padrão
const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 10000, // 10 segundos de timeout
});

/**
 * Interceptor de resposta para tratamento de erros
 * 
 * Intercepta todas as respostas e trata erros de forma centralizada
 */
api.interceptors.response.use(
    // Sucesso - retorna os dados diretamente
    (response) => response.data,
    // Erro - formata a mensagem de erro
    (error) => {
        const message = error.response?.data?.message || 
                       error.message || 
                       'Ocorreu um erro na comunicação com o servidor';
        return Promise.reject(new Error(message));
    }
);

/**
 * Serviço de Tarefas (Tasks)
 * 
 * Contém todos os métodos para interagir com a API de tarefas
 */
const taskService = {
    /**
     * Obtém todas as tarefas
     * @returns {Promise<Array>} Lista de tarefas
     */
    getAll: async () => {
        const response = await api.get('/tasks');
        return response.data;
    },

    /**
     * Cria uma nova tarefa
     * @param {string} title - Título da tarefa
     * @returns {Promise<Object>} Tarefa criada
     */
    create: async (title) => {
        const response = await api.post('/tasks', { title });
        return response.data;
    },

    /**
     * Atualiza uma tarefa existente
     * @param {string} id - ID da tarefa
     * @param {Object} updates - Dados a atualizar (title, completed)
     * @returns {Promise<Object>} Tarefa atualizada
     */
    update: async (id, updates) => {
        const response = await api.patch(`/tasks/${id}`, updates);
        return response.data;
    },

    /**
     * Alterna o estado de conclusão de uma tarefa
     * @param {string} id - ID da tarefa
     * @param {boolean} completed - Novo estado
     * @returns {Promise<Object>} Tarefa atualizada
     */
    toggleComplete: async (id, completed) => {
        const response = await api.patch(`/tasks/${id}`, { completed });
        return response.data;
    },

    /**
     * Elimina uma tarefa
     * @param {string} id - ID da tarefa
     * @returns {Promise<Object>} Resposta da API
     */
    delete: async (id) => {
        const response = await api.delete(`/tasks/${id}`);
        return response;
    }
};

export default taskService;
