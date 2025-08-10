import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AuthorWebsite from './AuthorWebsite.jsx'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthorWebsite />
  </React.StrictMode>
)
