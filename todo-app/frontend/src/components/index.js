/**
 * ============================================
 * EXPORTAÇÃO DE COMPONENTES (Barrel Export)
 * ============================================
 * 
 * Este ficheiro centraliza as exportações dos componentes.
 * Permite importar vários componentes de uma só vez:
 * 
 * import { Header, TaskForm, TaskList } from './components';
 * 
 * Em vez de:
 * import Header from './components/Header';
 * import TaskForm from './components/TaskForm';
 * ...
 */

export { default as Header } from './Header';
export { default as TaskForm } from './TaskForm';
export { default as TaskItem } from './TaskItem';
export { default as TaskList } from './TaskList';
export { default as ErrorMessage } from './ErrorMessage';
export { default as FilterTabs } from './FilterTabs';
