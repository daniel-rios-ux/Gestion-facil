import { useState, useEffect } from 'react'
import ModalAgregarVenta from '../components/ModalAgregarVenta'

function Ventas() {
  const [ventas, setVentas] = useState([])
  const [clientes, setClientes] = useState([])
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    cargarVentas()
    cargarClientes()
  }, [])

  const cargarVentas = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/ventas')
      const data = await response.json()
      
      if (Array.isArray(data)) {
        setVentas(data)
      } else if (data.data && Array.isArray(data.data)) {
        setVentas(data.data)
      } else {
        console.error('Formato inesperado:', data)
        setVentas([])
      }
    } catch (err) {
      console.error('Error cargando ventas:', err)
      setVentas([])
    }
  }

  const cargarClientes = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/clientes')
      const data = await response.json()
      
      if (Array.isArray(data)) {
        setClientes(data)
      } else if (data.data && Array.isArray(data.data)) {
        setClientes(data.data)
      } else {
        setClientes([])
      }
    } catch (err) {
      console.error('Error cargando clientes:', err)
      setClientes([])
    }
  }

  const handleAgregarVenta = async (nuevaVenta) => {
    try {
      const response = await fetch('http://localhost:3000/api/ventas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nuevaVenta)
      })

      if (response.ok) {
        const ventaCreada = await response.json()
        setVentas([...ventas, ventaCreada])
        setModalOpen(false)
        alert('Venta agregada exitosamente')
      } else {
        alert('Error al agregar venta')
      }
    } catch (err) {
      console.error('Error:', err)
      alert('Error de conexión')
    }
  }

  const handleEliminarVenta = async (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar esta venta?')) {
      try {
        const response = await fetch(`http://localhost:3000/api/ventas/${id}`, {
          method: 'DELETE'
        })

        if (response.ok) {
          setVentas(ventas.filter(v => v.id !== id))
          alert('Venta eliminada')
        }
      } catch (err) {
        console.error('Error:', err)
      }
    }
  }

  return (
    <div>
      <h2>Gestión de Ventas</h2>
      <button className="btn-primary" onClick={() => setModalOpen(true)}>+ Nueva Venta</button>

      <ModalAgregarVenta 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)}
        onAgregarVenta={handleAgregarVenta}
        clientes={clientes}
      />
      
      <div style={{ marginTop: '20px' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#34495e', color: 'white' }}>
              <th style={{ padding: '10px', border: '1px solid #ddd' }}>ID</th>
              <th style={{ padding: '10px', border: '1px solid #ddd' }}>Cliente</th>
              <th style={{ padding: '10px', border: '1px solid #ddd' }}>Total</th>
              <th style={{ padding: '10px', border: '1px solid #ddd' }}>Estado</th>
              <th style={{ padding: '10px', border: '1px solid #ddd' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {ventas.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ padding: '20px', textAlign: 'center' }}>
                  No hay ventas registradas
                </td>
              </tr>
            ) : (
              ventas.map(venta => {
                const cliente = clientes.find(c => c.id === venta.cliente_id)
                return (
                  <tr key={venta.id}>
                    <td style={{ padding: '10px', border: '1px solid #ddd' }}>{venta.id}</td>
                    <td style={{ padding: '10px', border: '1px solid #ddd' }}>{cliente?.nombre || venta.cliente_id}</td>
                    <td style={{ padding: '10px', border: '1px solid #ddd' }}>${venta.total}</td>
                    <td style={{ padding: '10px', border: '1px solid #ddd' }}>{venta.estado || '-'}</td>
                    <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                      <button style={{ marginRight: '5px' }}>Editar</button>
                      <button onClick={() => handleEliminarVenta(venta.id)}>Eliminar</button>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Ventas
