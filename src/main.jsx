import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { router } from './Routes/Routes.jsx'
import { RouterProvider } from 'react-router'
import DoctorProvider from './Context/useDoctorContext.jsx'






createRoot(document.getElementById('root')).render(
  <StrictMode>
    <DoctorProvider>
      <RouterProvider router={router}></RouterProvider>
    </DoctorProvider>
  </StrictMode>,
)


