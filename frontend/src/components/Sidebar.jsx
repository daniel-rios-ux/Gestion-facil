import { Link } from 'react-router-dom'

function Sidebar() {
  return (
    <aside className="sidebar">
      <ul className="sidebar-menu">
        <li><Link to="/">Dashboard</Link></li>
        <li><Link to="/ventas">Ventas</Link></li>
        <li><Link to="/inventario">Inventario</Link></li>
        <li><Link to="/clientes">Clientes</Link></li>
        <li><Link to="/configuracion">Configuración</Link></li>
      </ul>
    </aside>
  )
}

export default Sidebar
