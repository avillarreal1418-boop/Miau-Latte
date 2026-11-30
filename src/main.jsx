import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

// Busca el elemento HTML donde se mostrará la aplicación React.
const elementoRaiz = document.getElementById('root');

// Comprueba que exista el elemento antes de iniciar React.
if (elementoRaiz) {
  createRoot(elementoRaiz).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}