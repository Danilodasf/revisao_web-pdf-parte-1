// Ponto de entrada do React. Aqui fazemos o bootstrap da aplicação.
// StrictMode ajuda a identificar padrões inseguros ou obsoletos durante o desenvolvimento.
import { StrictMode } from 'react'
// createRoot configura o novo root API do React 18 para renderização
import { createRoot } from 'react-dom/client'
// Estilos globais da aplicação
import './index.css'
// Componente principal da aplicação
import App from './App.jsx'

// Monta a aplicação no elemento #root (ver index.html)
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Renderiza o App dentro do StrictMode para melhores avisos em dev */}
    <App />
  </StrictMode>,
)
