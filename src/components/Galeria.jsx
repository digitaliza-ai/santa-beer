import React, { useState, useEffect } from 'react'
import './Galeria.css'

const Galeria = () => {
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Configuração para Google Drive API
  // Substitua estas constantes pelos seus valores reais
  const GOOGLE_DRIVE_FOLDER_ID = '' // ID da pasta do Google Drive
  const GOOGLE_DRIVE_API_KEY = '' // Sua API Key do Google Cloud Console

  // Alternativa: Use URLs diretas de imagens
  // Você pode adicionar URLs de imagens diretamente aqui
  const IMAGES_DIRECT_URLS = [
    // Exemplo:
    // { url: 'https://exemplo.com/imagem1.jpg', alt: 'Descrição da imagem' },
  ]

  useEffect(() => {
    const fetchImages = async () => {
      try {
        setLoading(true)

        // Opção 1: Buscar imagens do Google Drive (se configurado)
        if (GOOGLE_DRIVE_FOLDER_ID && GOOGLE_DRIVE_API_KEY) {
          try {
            const response = await fetch(
              `https://www.googleapis.com/drive/v3/files?q='${GOOGLE_DRIVE_FOLDER_ID}'+in+parents&key=${GOOGLE_DRIVE_API_KEY}&fields=files(id,name,thumbnailLink,webViewLink)`
            )
            
            if (!response.ok) {
              throw new Error('Erro ao buscar imagens do Google Drive')
            }

            const data = await response.json()
            
            // Converter arquivos do Drive em URLs de imagem
            const driveImages = data.files
              .filter(file => file.thumbnailLink) // Apenas arquivos com thumbnail
              .map(file => ({
                url: file.thumbnailLink.replace('=s220', '=s800'), // Aumentar tamanho da imagem
                alt: file.name,
                id: file.id
              }))

            setImages(driveImages)
          } catch (driveError) {
            console.error('Erro ao buscar do Google Drive:', driveError)
            // Fallback para URLs diretas se houver
            if (IMAGES_DIRECT_URLS.length > 0) {
              setImages(IMAGES_DIRECT_URLS)
            } else {
              setError('Erro ao carregar imagens do Google Drive')
            }
          }
        } 
        // Opção 2: Usar URLs diretas
        else if (IMAGES_DIRECT_URLS.length > 0) {
          setImages(IMAGES_DIRECT_URLS)
        } 
        // Opção 3: Nenhuma configuração
        else {
          setImages([])
        }

        setLoading(false)
      } catch (err) {
        setError('Erro ao carregar imagens')
        setLoading(false)
        console.error(err)
      }
    }

    fetchImages()
  }, [])

  return (
    <section id="galeria" className="galeria">
      <h2 className="section-title">Galeria</h2>
      {loading && (
        <div className="galeria-loading">
          <p>Carregando imagens...</p>
        </div>
      )}
      {error && (
        <div className="galeria-error">
          <p>{error}</p>
          <p className="galeria-note">
            Para exibir imagens do Google Drive, configure a API Key e o Folder ID no componente Galeria.jsx
          </p>
        </div>
      )}
      {!loading && !error && images.length === 0 && (
        <div className="galeria-empty">
          <p>Nenhuma imagem disponível no momento.</p>
          <p className="galeria-note">
            Para exibir imagens do Google Drive, configure a API Key e o Folder ID no componente Galeria.jsx
          </p>
        </div>
      )}
      <div className="galeria-grid">
        {images.map((image, index) => (
          <div key={image.id || index} className="galeria-item">
            <img src={image.url} alt={image.alt || `Galeria ${index + 1}`} loading="lazy" />
          </div>
        ))}
      </div>
    </section>
  )
}

export default Galeria

