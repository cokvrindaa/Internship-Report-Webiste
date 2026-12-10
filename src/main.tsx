/**
 * Titik masuk utama (entry point) aplikasi React.
 * File ini me-render komponen akar <App /> ke elemen DOM #root di index.html
 * menggunakan React StrictMode untuk mendeteksi potensi masalah saat pengembangan.
 */
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';

// Pasang aplikasi React ke elemen #root
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
