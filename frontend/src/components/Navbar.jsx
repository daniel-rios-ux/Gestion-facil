import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ModalPerfil from './ModalPerfil'

function Navbar() {
  const navigate = useNavigate()
  const usuario = JSON.parse(localStorage.getItem('usuario') || '{}')
  const [modalPerfilOpen, setModalPerfilOpen] = useState(false)

  const handleSalir = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('usuario')
    // Dispara un evento para que App.jsx se entere del logout
    window.dispatchEvent(new Event('logout'))
    navigate('/login')
  }

  return (
    <>
      <nav className="navbar">
        <div className="navbar-brand">
          <h1>Gestión Fácil</h1>
        </div>
        <div style={{ flex: 1, paddingLeft: '20px', display: 'flex', alignItems: 'center', color: 'white', fontSize: '16px' }}>
          {usuario.nombre && `Bienvenido, ${usuario.nombre}`}
        </div>
        <div className="navbar-menu">
          <ul>
            <li>
              <button onClick={() => setModalPerfilOpen(true)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', fontSize: '16px' }}>
                Perfil
              </button>
            </li>
            <li>
              <button onClick={handleSalir} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', fontSize: '16px' }}>
                Salir
              </button>
            </li>
          </ul>
        </div>
      </nav>

      <ModalPerfil isOpen={modalPerfilOpen} onClose={() => setModalPerfilOpen(false)} usuario={usuario} />
    </>
  )
}

export default Navbar
