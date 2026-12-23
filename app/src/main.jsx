import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// DEBUG TEMPORÁRIO: expõe qualquer erro de runtime/import visivelmente no DOM,
// já que o console não é inspecionável neste ambiente de teste. Remover depois.
window.addEventListener('error', (e) => {
  const el = document.createElement('pre')
  el.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#fff;color:#c00;padding:20px;font-size:14px;overflow:auto;white-space:pre-wrap;'
  el.textContent = 'ERRO: ' + e.message + '\n' + (e.error && e.error.stack || '')
  document.body.appendChild(el)
})
window.addEventListener('unhandledrejection', (e) => {
  const el = document.createElement('pre')
  el.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#fff;color:#c00;padding:20px;font-size:14px;overflow:auto;white-space:pre-wrap;'
  el.textContent = 'PROMISE REJECTION: ' + (e.reason && (e.reason.stack || e.reason.message || e.reason))
  document.body.appendChild(el)
})

try {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
} catch (err) {
  const el = document.createElement('pre')
  el.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#fff;color:#c00;padding:20px;font-size:14px;overflow:auto;white-space:pre-wrap;'
  el.textContent = 'ERRO NO RENDER: ' + err.message + '\n' + err.stack
  document.body.appendChild(el)
}
