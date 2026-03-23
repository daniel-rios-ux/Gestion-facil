import { useState } from 'react'

function ModalAgregarVenta({ isOpen, onClose, onAgregarVenta, clientes }) {
  const [venta, setVenta] = useState({
    cliente_id: '',
    total: '',
    estado: 'pendiente'
  })
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setVenta({ ...venta, [name]: value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!venta.cliente_id) {
      setError('El cliente es requerido')
      return
    }

    if (!venta.total || venta.total <= 0) {
      setError('El total debe ser mayor a 0')
      return
    }

    onAgregarVenta(venta)
    setVenta({ cliente_id: '', total: '', estado: 'pendiente' })
  }

  if (!isOpen) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>Registrar Nueva Venta</h2>
        {error && <div className="alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Cliente *</label>
            <select
              name="cliente_id"
              value={venta.cliente_id}
              onChange={handleChange}
              required
              style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '14px' }}
            >
              <option value="">Selecciona un cliente</option>
              {clientes.map(cliente => (
                <option key={cliente.id} value={cliente.id}>
                  {cliente.nombre}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Total *</label>
            <input
              type="number"
              name="total"
              value={venta.total}
              onChange={handleChange}
              placeholder="0.00"
              step="0.01"
              required
              style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '14px' }}
            />
          </div>

          <div className="form-group">
            <label>Estado</label>
            <select
              name="estado"
              value={venta.estado}
              onChange={handleChange}
              style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '14px' }}
            >
              <option value="pendiente">Pendiente</option>
              <option value="completada">Completada</option>
              <option value="cancelada">Cancelada</option>
            </select>
          </div>

          <div className="modal-buttons">
            <button type="submit" className="btn-primary">Guardar Venta</button>
            <button type="button" className="btn-secondary" onClick={onClose}>Cancelar</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ModalAgregarVenta
