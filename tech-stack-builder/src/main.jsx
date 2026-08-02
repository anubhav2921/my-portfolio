import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const container = document.getElementById('tech-stack-root');
if (container) {
  createRoot(container).render(<App />);
}
