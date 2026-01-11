/**
 * ============================================
 * COMPONENTE: ErrorMessage
 * ============================================
 * 
 * Exibe mensagens de erro de forma amigável.
 * 
 * Props:
 * - message: Texto do erro
 * - onDismiss: Função para fechar a mensagem
 * 
 * Este componente demonstra:
 * - Componentes de feedback ao utilizador
 * - Estilização condicional
 */

import { FiAlertCircle, FiX } from 'react-icons/fi';

/**
 * Componente para exibir mensagens de erro
 * 
 * @param {Object} props - Propriedades do componente
 * @param {string} props.message - Mensagem de erro
 * @param {Function} props.onDismiss - Callback para fechar
 */
const ErrorMessage = ({ message, onDismiss }) => {
    // Não renderiza se não houver mensagem
    if (!message) return null;

    return (
        <div className="
            flex items-center gap-3 p-4 mb-4
            bg-red-50 border border-red-200 rounded-lg
            text-red-700 animate-fade-in
        ">
            <FiAlertCircle className="w-5 h-5 flex-shrink-0" />
            <span className="flex-1">{message}</span>
            {onDismiss && (
                <button
                    onClick={onDismiss}
                    className="p-1 hover:bg-red-100 rounded transition-colors"
                    title="Fechar"
                >
                    <FiX className="w-4 h-4" />
                </button>
            )}
        </div>
    );
};

export default ErrorMessage;
