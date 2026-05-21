import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import EmojiProvider from './context/EmojiContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <EmojiProvider>
      <App />
    </EmojiProvider>
  </StrictMode>,
)
