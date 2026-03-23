import { useState } from 'react'

function Configuracion() {
  const [empresa, setEmpresa] = useState({
    nombre: 'Gestión Fácil',
    email: 'contacto@gestionfacil.com',
    telefono: '+1234567890',
    direccion: 'Tu dirección aquí'
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setEmpresa({ ...empresa, [name]: value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Configuración guardada')
  }

  return (
    <div>
      <h2>Configuración del Sistema</h2>
      
      <form onSubmit={handleSubmit} style={{ maxWidth: '500px', marginTop: '20px' }}>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Nombre de Empresa:</label>
          <input
            type="text"
            name="nombre"
            value={empresa.nombre}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Email:</label>
          <input
            type="email"
            name="email"
            value={empresa.email}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Teléfono:</label>
          <input
            type="tel"
            name="telefono"
            value={empresa.telefono}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Dirección:</label>
          <textarea
            name="direccion"
            value={empresa.direccion}
            onChange={handleChange}
            rows="4"
            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
          />
        </div>

        <button type="submit" className="btn-primary">Guardar Cambios</button>
      </form>
    </div>
  )
}

export default Configuracion
