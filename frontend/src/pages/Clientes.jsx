import { useState, useEffect } from 'react'
import ModalAgregarCliente from '../components/ModalAgregarCliente'

function Clientes() {
  const [clientes, setClientes] = useState([])
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    cargarClientes()
  }, [])

  const cargarClientes = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/clientes')
      const data = await response.json()
      
      // Manejo de respuestas
      if (Array.isArray(data)) {
        setClientes(data)
      } else if (data.data && Array.isArray(data.data)) {
        setClientes(data.data)
      } else {
        console.error('Formato inesperado:', data)
        setClientes([])
      }
    } catch (err) {
      console.error('Error cargando clientes:', err)
      setClientes([])
    }
  }

  const handleAgregarCliente = async (nuevoCliente) => {
    try {
      const response = await fetch('http://localhost:3000/api/clientes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nuevoCliente)
      })

      if (response.ok) {
        const clienteCreado = await response.json()
        setClientes([...clientes, clienteCreado])
        setModalOpen(false)
        alert('Cliente agregado exitosamente')
      } else {
        alert('Error al agregar cliente')
      }
    } catch (err) {
      console.error('Error:', err)
      alert('Error de conexión')
    }
  }

  const handleEliminarCliente = async (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este cliente?')) {
      try {
        const response = await fetch(`http://localhost:3000/api/clientes/${id}`, {
          method: 'DELETE'
        })

        if (response.ok) {
          setClientes(clientes.filter(c => c.id !== id))
          alert('Cliente eliminado')
        }
      } catch (err) {
        console.error('Error:', err)
      }
    }
  }

  return (
    <div>
      <h2>Gestión de Clientes</h2>
      <button className="btn-primary" onClick={() => setModalOpen(true)}>+ Nuevo Cliente</button>

      <ModalAgregarCliente 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)}
        onAgregarCliente={handleAgregarCliente}
      />
      
      <div style={{ marginTop: '20px' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#34495e', color: 'white' }}>
              <th style={{ padding: '10px', border: '1px solid #ddd' }}>ID</th>
              <th style={{ padding: '10px', border: '1px solid #ddd' }}>Nombre</th>
              <th style={{ padding: '10px', border: '1px solid #ddd' }}>Email</th>
              <th style={{ padding: '10px', border: '1px solid #ddd' }}>Teléfono</th>
              <th style={{ padding: '10px', border: '1px solid #ddd' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {clientes.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ padding: '20px', textAlign: 'center' }}>
                  No hay clientes registrados
                </td>
              </tr>
            ) : (
              clientes.map(cliente => (
                <tr key={cliente.id}>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{cliente.id}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{cliente.nombre}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{cliente.email || '-'}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{cliente.telefono || '-'}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                    <button style={{ marginRight: '5px' }}>Editar</button>
                    <button onClick={() => handleEliminarCliente(cliente.id)}>Eliminar</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Clientes
