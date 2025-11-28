import React from 'react'
import { InstagramLogo, FacebookLogo } from 'phosphor-react'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p>&copy; 2024 Santa Beer. Todos os direitos reservados.</p>
        <div className="footer-social">
          <a 
            href="https://www.instagram.com/santabeerpvai/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="social-link"
            aria-label="Instagram"
          >
            <InstagramLogo size={24} weight="fill" />
            <span>Instagram</span>
          </a>
          <a 
            href="https://www.facebook.com/santabeerpvai/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="social-link"
            aria-label="Facebook"
          >
            <FacebookLogo size={24} weight="fill" />
            <span>Facebook</span>
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer

