import React, { useState, useEffect } from 'react'
import './Galeria.css'

const Galeria = () => {
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const API_KEY = import.meta.env.VITE_API_KEY
  const GALERIA_FOLDER_ID = import.meta.env.VITE_GALERIA_FOLDER_ID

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
    const fetchImages = async () => {
      try {
        setLoading(true)

        if (API_KEY && GALERIA_FOLDER_ID) {
          const result = await fetchDriveImages(GALERIA_FOLDER_ID)
          
          if (result.error) {
            setError('Erro ao carregar imagens do Google Drive')
          } else if (result.files && result.files.length > 0) {
            const driveImages = result.files.map(file => ({
              url: getDirectImageUrl(file.id),
              alt: file.name,
              id: file.id
            }))
            setImages(driveImages)
          } else {
            setImages([])
          }
        } else {
          setError('Configuração do Google Drive não encontrada')
        }

        setLoading(false)
      } catch (err) {
        setError('Erro ao carregar imagens')
        setLoading(false)
        console.error(err)
      }
    }

    fetchImages()
  }, [API_KEY, GALERIA_FOLDER_ID])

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

