const pool = require('../config/database')

// Controlador de ventas
exports.getAll = async (req, res) => {
  try {
    const [ventas] = await pool.query('SELECT * FROM ventas ORDER BY id DESC')
    res.json(ventas || [])
  } catch (error) {
    console.error('Error en getAll ventas:', error.message)
    res.json([])
  }
}

exports.getById = async (req, res) => {
  try {
    const [venta] = await pool.query('SELECT * FROM ventas WHERE id = ?', [req.params.id])
    if (venta.length === 0) {
      return res.status(404).json({ message: 'Venta no encontrada' })
    }
    res.json(venta[0])
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener venta', error: error.message })
  }
}

exports.create = async (req, res) => {
  try {
    const { cliente_id, usuario_id, total, estado } = req.body
    
    if (!cliente_id || !total) {
      return res.status(400).json({ message: 'Cliente_id y total son requeridos' })
    }

    const [result] = await pool.query(
      'INSERT INTO ventas (cliente_id, usuario_id, total, estado) VALUES (?, ?, ?, ?)',
      [cliente_id, usuario_id || 1, total, estado || 'pendiente']
    )
    
    res.status(201).json({ id: result.insertId, cliente_id, usuario_id, total, estado })
  } catch (error) {
    res.status(500).json({ message: 'Error al crear venta', error: error.message })
  }
}

exports.update = async (req, res) => {
  try {
    const { cliente_id, usuario_id, total, estado } = req.body
    
    const [result] = await pool.query(
      'UPDATE ventas SET cliente_id = ?, usuario_id = ?, total = ?, estado = ? WHERE id = ?',
      [cliente_id, usuario_id, total, estado, req.params.id]
    )
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Venta no encontrada' })
    }
    
    res.json({ message: 'Venta actualizada' })
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar venta', error: error.message })
  }
}

exports.delete = async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM ventas WHERE id = ?', [req.params.id])
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Venta no encontrada' })
    }
    
    res.json({ message: 'Venta eliminada' })
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar venta', error: error.message })
  }
}
