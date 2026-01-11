/**
 * ============================================
 * COMPONENTE PRINCIPAL - App
 * ============================================
 * 
 * Este é o componente raiz da aplicação React.
 * Compõe todos os outros componentes e gere o estado global.
 * 
 * Estrutura:
 * - Header: Cabeçalho com título
 * - TaskForm: Formulário para adicionar tarefas
 * - ErrorMessage: Exibe erros se houver
 * - TaskList: Lista de tarefas
 * 
 * Usa o hook personalizado useTasks para toda a lógica
 * de gestão de tarefas.
 */

import { Header, TaskForm, TaskList, ErrorMessage, FilterTabs } from './components';
import useTasks from './hooks/useTasks';

/**
 * Componente principal da aplicação
 */
function App() {
    // Hook personalizado para gestão de tarefas
    // Retorna estados e funções para CRUD de tarefas
    const {
        tasks,
        loading,
        error,
        addTask,
        toggleTask,
        deleteTask,
        clearError,
        filter,
        setFilter,
        counts,
    } = useTasks();

    return (
        <div className="min-h-screen py-8 px-4">
            <div className="max-w-2xl mx-auto">
                {/* Cabeçalho */}
                <Header />

                {/* Container principal */}
                <main className="card">
                    {/* Formulário de adição */}
                    <TaskForm onAddTask={addTask} />

                    {/* Filtros */}
                    <FilterTabs
                        active={filter}
                        onChange={setFilter}
                        counts={counts}
                    />

                    {/* Mensagem de erro */}
                    <ErrorMessage 
                        message={error} 
                        onDismiss={clearError} 
                    />

                    {/* Lista de tarefas */}
                    <TaskList
                        tasks={tasks}
                        loading={loading}
                        onToggle={toggleTask}
                        onDelete={deleteTask}
                    />
                </main>

                {/* Rodapé */}
                <footer className="text-center mt-8 text-gray-400 text-sm">
                    <p>
                        Desenvolvido com ❤️ usando React + Vite + Tailwind CSS
                    </p>
                    <p className="mt-1">
                        Backend: Node.js + Express + MongoDB
                    </p>
                </footer>
            </div>
        </div>
    );
}

export default App;
