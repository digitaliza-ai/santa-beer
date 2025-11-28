import React, { useState } from 'react'
import { Phone, Envelope, InstagramLogo, FacebookLogo, Check } from 'phosphor-react'
import './Contato.css'

const Contato = () => {
  const [emailCopied, setEmailCopied] = useState(false)

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/5544998080003', '_blank', 'noopener,noreferrer')
  }

  const handleEmailClick = async () => {
    const email = 'santabeerpvai@gmail.com'
    try {
      await navigator.clipboard.writeText(email)
      setEmailCopied(true)
      setTimeout(() => setEmailCopied(false), 2000)
    } catch (err) {
      console.error('Erro ao copiar email:', err)
    }
  }

  const handleInstagramClick = () => {
    window.open('https://www.instagram.com/santabeerpvai/', '_blank', 'noopener,noreferrer')
  }

  const handleFacebookClick = () => {
    window.open('https://www.facebook.com/santabeerpvai/', '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="contato" className="contato">
      <h2 className="section-title">Contato</h2>
      <div className="contato-grid">
        <div className="contato-card" onClick={handleWhatsAppClick}>
          <div className="contato-icon">
            <Phone size={48} weight="fill" />
          </div>
          <h3>Telefone</h3>
          <p className="contato-info">(44) 99808-0003</p>
          <p className="contato-action">Clique para conversar no WhatsApp</p>
        </div>

        <div className="contato-card" onClick={handleEmailClick}>
          <div className="contato-icon">
            <Envelope size={48} weight="fill" />
          </div>
          <h3>E-mail</h3>
          <p className="contato-info">santabeerpvai@gmail.com</p>
          <p className="contato-action">
            {emailCopied ? (
              <span className="copied-message">
                <Check size={16} weight="bold" /> Copiado!
              </span>
            ) : (
              'Clique para copiar e-mail'
            )}
          </p>
        </div>

        <div className="contato-card" onClick={handleInstagramClick}>
          <div className="contato-icon">
            <InstagramLogo size={48} weight="fill" />
          </div>
          <h3>Instagram</h3>
          <p className="contato-info">@santabeerpvai</p>
          <p className="contato-action">Clique para acessar</p>
        </div>

        <div className="contato-card" onClick={handleFacebookClick}>
          <div className="contato-icon">
            <FacebookLogo size={48} weight="fill" />
          </div>
          <h3>Facebook</h3>
          <p className="contato-info">Santa Beer</p>
          <p className="contato-action">Clique para acessar</p>
        </div>
      </div>
    </section>
  )
}

export default Contato

