import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router'
import { Header } from './components/Header.jsx'
import { Footer } from './components/Footer.jsx'
import { Inicio } from './pages/inicio.jsx'
import { Cita } from './pages/cita.jsx'
import { CitaAgendada } from './pages/cita-agendada.jsx'

import './estilos.css'
import { InicioSesion } from './pages/inicio-sesion.jsx'
import { Administrador } from './pages/admin/adminstrador.jsx'
import { RutaAdministrador } from './components/ruta-administrador.jsx';
import { Urgencias } from './pages/urgencias.jsx'
import { Vacunas } from './pages/vacunas.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="" element={<Inicio />} />
        <Route path="/cita" element={<Cita />} />
        <Route path="/citaagendada" element={<CitaAgendada />} />
        <Route path="/urgencias" element={<Urgencias/>}/>
        <Route path="/vacunas" element={<Vacunas/>}/>
        <Route path="/inicio-sesion" element={<InicioSesion />}/>

        <Route path="/administrador" element={<RutaAdministrador><Administrador/></RutaAdministrador>}/>
      </Routes>
      <Footer />
    </BrowserRouter>
  </StrictMode>,
)
