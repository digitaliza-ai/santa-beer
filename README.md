# Santa Beer - Landing Page

Landing page moderna e responsiva para o Santa Beer em Paiçandu, PR.

## 🚀 Como executar

### Instalação

```bash
npm install
```

### Desenvolvimento

```bash
npm run dev
```

O projeto estará disponível em `http://localhost:5173`

### Build para produção

```bash
npm run build
```

## 📁 Estrutura do Projeto

```
src/
├── components/
│   ├── Header.jsx       # Cabeçalho com logo e navegação
│   ├── Footer.jsx       # Rodapé com links sociais
│   ├── Sobre.jsx        # Seção sobre o estabelecimento
│   ├── Galeria.jsx      # Galeria de imagens (Google Drive)
│   ├── Contato.jsx      # Cards de contato
│   └── Endereco.jsx     # Mapa do Google Maps
├── App.jsx              # Componente principal
├── main.jsx             # Ponto de entrada
└── index.css            # Estilos globais
```

## 🔧 Configuração da Galeria (Google Drive)

Para exibir imagens do Google Drive, você precisa:

1. Criar uma API Key no [Google Cloud Console](https://console.cloud.google.com/)
2. Habilitar a API do Google Drive
3. Obter o ID da pasta do Google Drive onde estão as imagens
4. Atualizar o componente `Galeria.jsx` com essas informações

Exemplo de implementação:

```javascript
const FOLDER_ID = 'seu-folder-id-aqui'
const API_KEY = 'sua-api-key-aqui'

const response = await fetch(
  `https://www.googleapis.com/drive/v3/files?q='${FOLDER_ID}'+in+parents&key=${API_KEY}`
)
```

## 📱 Recursos

- ✅ Design responsivo
- ✅ Navegação suave entre seções
- ✅ Integração com WhatsApp
- ✅ Links para redes sociais
- ✅ Mapa do Google Maps integrado
- ✅ Componentes reutilizáveis

## 🎨 Tecnologias

- React 18
- Vite
- CSS3 (Grid e Flexbox)

