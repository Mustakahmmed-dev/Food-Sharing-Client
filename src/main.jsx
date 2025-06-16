import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router'
import { Router } from './routes/Router'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import AuthProvider from './contexts/AuthProvider'
import { ToastContainer } from 'react-toastify'

const queryClient = new QueryClient();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    
    <AuthProvider>
      <QueryClientProvider client={queryClient}>
      <RouterProvider router={Router}> </RouterProvider>
      <ToastContainer></ToastContainer>
      </QueryClientProvider>
    </AuthProvider>
  </StrictMode>,
)
