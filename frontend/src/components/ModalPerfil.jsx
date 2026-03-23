function ModalPerfil({ isOpen, onClose, usuario }) {
  if (!isOpen) return null

  const formatearFecha = (fecha) => {
    if (!fecha) return '-'
    return new Date(fecha).toLocaleDateString('es-ES')
  }

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '30px',
        borderRadius: '8px',
        maxWidth: '500px',
        width: '90%',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
      }}>
        <h2 style={{ marginTop: 0, color: '#2c3e50' }}>Mi Perfil</h2>
        
        <div style={{ marginBottom: '15px' }}>
          <label style={{ fontWeight: 'bold', color: '#34495e' }}>Nombre:</label>
          <p style={{ margin: '5px 0', color: '#555' }}>{usuario.nombre}</p>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ fontWeight: 'bold', color: '#34495e' }}>Email:</label>
          <p style={{ margin: '5px 0', color: '#555' }}>{usuario.email}</p>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ fontWeight: 'bold', color: '#34495e' }}>Teléfono:</label>
          <p style={{ margin: '5px 0', color: '#555' }}>{usuario.telefono || '-'}</p>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ fontWeight: 'bold', color: '#34495e' }}>Fecha de Nacimiento:</label>
          <p style={{ margin: '5px 0', color: '#555' }}>{formatearFecha(usuario.fecha_nacimiento)}</p>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ fontWeight: 'bold', color: '#34495e' }}>Tipo de Negocio:</label>
          <p style={{ margin: '5px 0', color: '#555' }}>{usuario.tipo_negocio || '-'}</p>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ fontWeight: 'bold', color: '#34495e' }}>Rol:</label>
          <p style={{ margin: '5px 0', color: '#555', textTransform: 'capitalize' }}>{usuario.rol}</p>
        </div>

        <button
          onClick={onClose}
          style={{
            width: '100%',
            padding: '10px',
            backgroundColor: '#27ae60',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: 'bold'
          }}
        >
          Cerrar
        </button>
      </div>
    </div>
  )
}

export default ModalPerfil
