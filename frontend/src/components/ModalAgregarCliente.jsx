import { useState } from 'react'

function ModalAgregarCliente({ isOpen, onClose, onAgregarCliente }) {
  const [cliente, setCliente] = useState({
    nombre: '',
    email: '',
    telefono: '',
    direccion: '',
    ciudad: ''
  })
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setCliente({ ...cliente, [name]: value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!cliente.nombre.trim()) {
      setError('El nombre es requerido')
      return
    }

    if (cliente.email && !cliente.email.includes('@')) {
      setError('Email inválido')
      return
    }

    if (cliente.nombre.length < 3) {
      setError('El nombre debe tener al menos 3 caracteres')
      return
    }

    onAgregarCliente(cliente)
    setCliente({ nombre: '', email: '', telefono: '', direccion: '', ciudad: '' })
  }

  if (!isOpen) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>Agregar Nuevo Cliente</h2>
        {error && <div className="alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nombre *</label>
            <input
              type="text"
              name="nombre"
              value={cliente.nombre}
              onChange={handleChange}
              placeholder="Nombre del cliente"
              required
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={cliente.email}
              onChange={handleChange}
              placeholder="email@ejemplo.com"
            />
          </div>

          <div className="form-group">
            <label>Teléfono</label>
            <input
              type="tel"
              name="telefono"
              value={cliente.telefono}
              onChange={handleChange}
              placeholder="+1 234 567 8900"
            />
          </div>

          <div className="form-group">
            <label>Dirección</label>
            <input
              type="text"
              name="direccion"
              value={cliente.direccion}
              onChange={handleChange}
              placeholder="Dirección del cliente"
            />
          </div>

          <div className="form-group">
            <label>Ciudad</label>
            <input
              type="text"
              name="ciudad"
              value={cliente.ciudad}
              onChange={handleChange}
              placeholder="Ciudad"
            />
          </div>

          <div className="modal-buttons">
            <button type="submit" className="btn-primary">Guardar Cliente</button>
            <button type="button" className="btn-secondary" onClick={onClose}>Cancelar</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ModalAgregarCliente
