import { useState, useEffect } from 'react'
import ModalAgregarProducto from '../components/ModalAgregarProducto'

function Inventario() {
  const [productos, setProductos] = useState([])
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    cargarProductos()
  }, [])

  const cargarProductos = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/inventario')
      const data = await response.json()
      
      // Manejo de respuestas
      if (Array.isArray(data)) {
        setProductos(data)
      } else if (data.data && Array.isArray(data.data)) {
        setProductos(data.data)
      } else {
        console.error('Formato inesperado:', data)
        setProductos([])
      }
    } catch (err) {
      console.error('Error cargando productos:', err)
      setProductos([])
    }
  }

  const handleAgregarProducto = async (nuevoProducto) => {
    try {
      const response = await fetch('http://localhost:3000/api/inventario', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nuevoProducto)
      })

      if (response.ok) {
        const productoCreado = await response.json()
        setProductos([...productos, productoCreado])
        setModalOpen(false)
        alert('Producto agregado exitosamente')
      } else {
        alert('Error al agregar producto')
      }
    } catch (err) {
      console.error('Error:', err)
      alert('Error de conexión')
    }
  }

  const handleEliminarProducto = async (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este producto?')) {
      try {
        const response = await fetch(`http://localhost:3000/api/inventario/${id}`, {
          method: 'DELETE'
        })

        if (response.ok) {
          setProductos(productos.filter(p => p.id !== id))
          alert('Producto eliminado')
        }
      } catch (err) {
        console.error('Error:', err)
      }
    }
  }

  return (
    <div>
      <h2>Gestión de Inventario</h2>
      <button className="btn-primary" onClick={() => setModalOpen(true)}>+ Agregar Producto</button>

      <ModalAgregarProducto 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)}
        onAgregarProducto={handleAgregarProducto}
      />
      
      <div style={{ marginTop: '20px' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#34495e', color: 'white' }}>
              <th style={{ padding: '10px', border: '1px solid #ddd' }}>ID</th>
              <th style={{ padding: '10px', border: '1px solid #ddd' }}>Nombre</th>
              <th style={{ padding: '10px', border: '1px solid #ddd' }}>Cantidad</th>
              <th style={{ padding: '10px', border: '1px solid #ddd' }}>Precio</th>
              <th style={{ padding: '10px', border: '1px solid #ddd' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productos.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ padding: '20px', textAlign: 'center' }}>
                  No hay productos registrados
                </td>
              </tr>
            ) : (
              productos.map(producto => (
                <tr key={producto.id}>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{producto.id}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{producto.nombre}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{producto.cantidad}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>${producto.precio}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                    <button style={{ marginRight: '5px' }}>Editar</button>
                    <button onClick={() => handleEliminarProducto(producto.id)}>Eliminar</button>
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

export default Inventario
