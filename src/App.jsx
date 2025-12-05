import React from 'react'
import { WhatsappLogo } from 'phosphor-react'
import Header from './components/Header'
import Footer from './components/Footer'
import Sobre from './components/Sobre'
import Galeria from './components/Galeria'
import Contato from './components/Contato'
import Endereco from './components/Endereco'
import './App.css'

function App() {
  const WHATSAPP_NUMBER = '5544998080003'
  const whatsHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Olá! Vi seu site e gostaria de mais informações.')}`

  return (
    <div className="App">
      <Header />
      <main>
        <Sobre />
        <Galeria />
        <Contato />
        <Endereco />
      </main>
      <Footer />
      
      {/* WhatsApp floating button - global */}
      <a className="whatsapp-fab" href={whatsHref} target="_blank" rel="noopener noreferrer" aria-label="Abrir WhatsApp">
        <WhatsappLogo size={28} weight="fill" color="#ffffff" />
      </a>
    </div>
  )
}

export default App

