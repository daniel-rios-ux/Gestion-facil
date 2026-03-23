import { useState } from 'react'

function ModalAgregarProducto({ isOpen, onClose, onAgregarProducto }) {
  const [producto, setProducto] = useState({
    nombre: '',
    descripcion: '',
    precio: '',
    cantidad: '',
    codigo: ''
  })
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setProducto({ ...producto, [name]: value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!producto.nombre.trim()) {
      setError('El nombre es requerido')
      return
    }

    if (!producto.precio || producto.precio <= 0) {
      setError('El precio debe ser mayor a 0')
      return
    }

    if (!producto.cantidad || producto.cantidad < 0) {
      setError('La cantidad no puede ser negativa')
      return
    }

    onAgregarProducto(producto)
    setProducto({ nombre: '', descripcion: '', precio: '', cantidad: '', codigo: '' })
  }

  if (!isOpen) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>Agregar Nuevo Producto</h2>
        {error && <div className="alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nombre *</label>
            <input
              type="text"
              name="nombre"
              value={producto.nombre}
              onChange={handleChange}
              placeholder="Nombre del producto"
              required
            />
          </div>

          <div className="form-group">
            <label>Descripción</label>
            <textarea
              name="descripcion"
              value={producto.descripcion}
              onChange={handleChange}
              placeholder="Descripción del producto"
              rows="3"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Precio *</label>
              <input
                type="number"
                name="precio"
                value={producto.precio}
                onChange={handleChange}
                placeholder="0.00"
                step="0.01"
                required
              />
            </div>

            <div className="form-group">
              <label>Cantidad *</label>
              <input
                type="number"
                name="cantidad"
                value={producto.cantidad}
                onChange={handleChange}
                placeholder="0"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Código</label>
            <input
              type="text"
              name="codigo"
              value={producto.codigo}
              onChange={handleChange}
              placeholder="SKU o código del producto"
            />
          </div>

          <div className="modal-buttons">
            <button type="submit" className="btn-primary">Guardar Producto</button>
            <button type="button" className="btn-secondary" onClick={onClose}>Cancelar</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ModalAgregarProducto
