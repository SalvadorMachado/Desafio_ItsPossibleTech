/**
 * ============================================
 * PONTO DE ENTRADA DA APLICAÇÃO REACT
 * ============================================
 * 
 * Este ficheiro é responsável por:
 * 1. Importar os estilos globais (Tailwind CSS)
 * 2. Renderizar o componente raiz (App) no DOM
 * 
 * O React.StrictMode ajuda a identificar problemas
 * potenciais durante o desenvolvimento.
 */

import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Renderiza a aplicação no elemento com id="root"
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
