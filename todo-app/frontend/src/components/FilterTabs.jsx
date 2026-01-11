/**
 * ============================================
 * COMPONENTE FilterTabs - Filtros de Tarefas
 * ============================================
 * 
 * Permite ao utilizador filtrar as tarefas por:
 * - Todas
 * - Pendentes
 * - Concluídas
 */

/**
 * Configuração dos filtros disponíveis
 */
const filters = [
    { key: 'all', label: 'Todas' },
    { key: 'pending', label: 'Pendentes' },
    { key: 'completed', label: 'Concluídas' },
];

/**
 * Componente de abas de filtro
 * 
 * @param {Object} props
 * @param {string} props.active - Filtro atualmente ativo
 * @param {Function} props.onChange - Callback quando o filtro muda
 * @param {Object} props.counts - Contadores { all, pending, completed }
 */
function FilterTabs({ active, onChange, counts }) {
    return (
        <div className="flex gap-2 mb-4 flex-wrap">
            {filters.map(({ key, label }) => {
                const isActive = active === key;
                return (
                    <button
                        key={key}
                        onClick={() => onChange(key)}
                        className={`
                            px-4 py-2 rounded-lg text-sm font-medium transition-colors
                            flex items-center gap-2
                            ${isActive
                                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md'
                                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                            }
                        `}
                    >
                        {label}
                        <span
                            className={`
                                inline-flex items-center justify-center
                                min-w-[1.25rem] h-5 px-1.5 rounded-full text-xs
                                ${isActive
                                    ? 'bg-white/20 text-white'
                                    : 'bg-gray-600 text-gray-300'
                                }
                            `}
                        >
                            {counts[key]}
                        </span>
                    </button>
                );
            })}
        </div>
    );
}

export default FilterTabs;
