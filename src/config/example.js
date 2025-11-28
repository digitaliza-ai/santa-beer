// Exemplo de configuração para Google Drive API
// Copie este arquivo para config.js e preencha com suas credenciais

export const GOOGLE_DRIVE_CONFIG = {
  // ID da pasta do Google Drive onde estão as imagens
  // Para obter: Abra a pasta no Google Drive, o ID está na URL
  // Exemplo: https://drive.google.com/drive/folders/1ABC123XYZ789
  FOLDER_ID: 'seu-folder-id-aqui',
  
  // API Key do Google Cloud Console
  // Para obter: https://console.cloud.google.com/apis/credentials
  API_KEY: 'sua-api-key-aqui'
}

// Alternativa: URLs diretas de imagens
// Use este array se preferir não usar Google Drive API
export const IMAGES_DIRECT_URLS = [
  // { url: 'https://exemplo.com/imagem1.jpg', alt: 'Descrição da imagem 1' },
  // { url: 'https://exemplo.com/imagem2.jpg', alt: 'Descrição da imagem 2' },
]

