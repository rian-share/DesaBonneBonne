import '../css/app.css';
import MainLayout from './Layouts/mainLayout' // Pastikan huruf kapital sesuai folder
import { createInertiaApp } from '@inertiajs/react'
import { createRoot } from 'react-dom/client'
import 'boxicons/css/boxicons.min.css';
createInertiaApp({
  progress:{
    color: '#8c7762',
    showSpinner:false,
  }
  ,
  resolve: async name => {
    const pages = import.meta.glob('./Pages/**/*.jsx', { eager: false })
    return await pages[`./Pages/${name}.jsx`]();
  },
  setup({ el, App, props }) { 
    createRoot(el).render(<App {...props} />)
  },
})