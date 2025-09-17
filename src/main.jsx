import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { GalleryListing } from './GalleryListing'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GalleryListing />
  </StrictMode>,
)
