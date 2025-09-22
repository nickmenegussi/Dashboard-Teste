import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App'
import { AuthProvider } from './modules/auth/AuthContext'
import ThemeProvider from './modules/theme/ThemeProvider'
import { setupMockApi } from './mocks/mockApi'

setupMockApi() // remove se for usar API real

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider><AuthProvider>
        <App />
      </AuthProvider></ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
)
