import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Links antigos com # (ex.: freplan.com.br/#/products) levam para o endereço novo (/produtos)
const ANTIGOS = { '/': '/', '/products': '/produtos', '/about': '/sobre', '/contact': '/contato' }
if (window.location.hash.startsWith('#/')) {
  const rota = window.location.hash.slice(1).split('?')[0]
  window.history.replaceState(null, '', ANTIGOS[rota] || '/')
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
