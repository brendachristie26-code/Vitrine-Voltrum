import Home from './components/Home'
import { LanguageProvider } from './i18n/LanguageContext'

// App: a home era um "jogo" 3D (React Three Fiber — avatar controlável andando por
// um santuário com runas gravadas em pedra). Removido a pedido direto da Christie
// ("o jogo da página inicial está extremamente pesado") — pesava demais, principalmente
// no celular. A home agora é uma página normal com scroll e motion com propósito
// (ver components/Home.jsx), sem WebGL/motor 3D — mais leve em qualquer aparelho,
// mesma copy institucional, mesmo link pro portal de trabalhos.
function App() {
  return (
    <LanguageProvider>
      <Home />
    </LanguageProvider>
  )
}

export default App
