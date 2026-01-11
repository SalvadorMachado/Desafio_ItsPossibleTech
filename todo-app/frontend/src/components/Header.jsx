/**
 * ============================================
 * COMPONENTE: Header
 * ============================================
 * 
 * Cabeçalho da aplicação com título e informações.
 * 
 * Este componente demonstra:
 * - Componentes de apresentação (sem lógica)
 * - Estilização com Tailwind CSS
 */

import { FiCheckSquare } from 'react-icons/fi';

/**
 * Componente de cabeçalho da aplicação
 */
const Header = () => {
    return (
        <header className="text-center mb-8">
            {/* Ícone e título */}
            <div className="flex items-center justify-center gap-3 mb-2">
                <FiCheckSquare className="w-10 h-10 text-blue-600" />
                <h1 className="text-4xl font-bold text-gray-800">
                    To-Do List
                </h1>
            </div>
            
            {/* Subtítulo */}
            <p className="text-gray-500">
                Organiza as tuas tarefas de forma simples e eficiente
            </p>
        </header>
    );
};

export default Header;
