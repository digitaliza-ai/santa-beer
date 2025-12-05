import React, { useState, useEffect } from 'react'
import './Galeria.css'

const Galeria = () => {
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [itemsPerPage, setItemsPerPage] = useState(3)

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

  const nextSlide = () => {
    if (images.length > 0) {
      setCurrentIndex((prevIndex) => {
        const maxIndex = Math.max(0, images.length - itemsPerPage)
        return prevIndex >= maxIndex ? 0 : prevIndex + 1
      })
    }
  }

  const prevSlide = () => {
    if (images.length > 0) {
      setCurrentIndex((prevIndex) => {
        const maxIndex = Math.max(0, images.length - itemsPerPage)
        return prevIndex <= 0 ? maxIndex : prevIndex - 1
      })
    }
  }

  // Ajustar itens por página baseado no tamanho da tela
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 480) {
        setItemsPerPage(1)
      } else if (window.innerWidth <= 768) {
        setItemsPerPage(2)
      } else {
        setItemsPerPage(3)
      }
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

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
      {images.length > 0 && (
        <div className="galeria-carousel-container">
          <button 
            className="carousel-nav carousel-nav-prev" 
            onClick={prevSlide}
            disabled={currentIndex === 0}
            aria-label="Imagem anterior"
          >
            ‹
          </button>
          
          <div className="galeria-carousel">
            <div 
              className="galeria-carousel-track"
              style={{
                transform: `translateX(-${currentIndex * (100 / itemsPerPage)}%)`
              }}
            >
              {images.map((image, index) => (
                <div key={image.id || index} className="galeria-item">
                  <img src={image.url} alt={image.alt || `Galeria ${index + 1}`} loading="lazy" />
                </div>
              ))}
            </div>
          </div>
          
          <button 
            className="carousel-nav carousel-nav-next" 
            onClick={nextSlide}
            disabled={currentIndex >= Math.max(0, images.length - itemsPerPage)}
            aria-label="Próxima imagem"
          >
            ›
          </button>
        </div>
      )}
    </section>
  )
}

export default Galeria

