import React, { useState, useEffect } from 'react'
import './Header.css'

const Header = () => {
  const API_KEY = import.meta.env.VITE_API_KEY
  const LOGO_FOLDER_ID = import.meta.env.VITE_LOGO_FOLDER_ID
  const [logoUrl, setLogoUrl] = useState('')

  const fetchDriveImages = async (folderId) => {
    try {
      const url = `https://www.googleapis.com/drive/v3/files?q='${folderId}'+in+parents+and+mimeType+contains+'image/'&key=${API_KEY}&fields=files(id,name,webViewLink,webContentLink)`
      const response = await fetch(url)

      if (!response.ok) {
        throw new Error(`Erro HTTP: ${response.status}`)
      }

      const data = await response.json()

      if (data.error) {
        console.error('Erro na API do Google Drive:', data.error)
        return { error: data.error }
      }

      return { files: data.files || [] }
    } catch (error) {
      console.error('Erro ao buscar imagens:', error)
      return { error: error.message }
    }
  }

  const getDirectImageUrl = (fileId) => {
    return `https://lh3.googleusercontent.com/d/${fileId}=s500?authuser=0`
  }

  useEffect(() => {
    const loadLogo = async () => {
      const result = await fetchDriveImages(LOGO_FOLDER_ID)
      if (result.files && result.files.length > 0) {
        const firstImage = result.files[0]
        setLogoUrl(getDirectImageUrl(firstImage.id))
      }
    }
    
    if (API_KEY && LOGO_FOLDER_ID) {
      loadLogo()
    }
  }, [API_KEY, LOGO_FOLDER_ID])

  return (
    <header className="header">
      <div className="header-container">
        <img 
          src={logoUrl}
          alt="Santa Beer Logo" 
          className="logo"
        />
        <nav className="nav">
          <a href="#sobre" className="nav-link">Sobre</a>
          <a href="#galeria" className="nav-link">Galeria</a>
          <a href="#contato" className="nav-link">Contato</a>
          <a href="#endereco" className="nav-link">Endereço</a>
        </nav>
      </div>
    </header>
  )
}

export default Header

