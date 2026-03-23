const pool = require('../config/database')

// Controlador de clientes
exports.getAll = async (req, res) => {
  try {
    const [clientes] = await pool.query('SELECT * FROM clientes')
    res.json(clientes)
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener clientes', error: error.message })
  }
}

exports.getById = async (req, res) => {
  try {
    const [cliente] = await pool.query('SELECT * FROM clientes WHERE id = ?', [req.params.id])
    if (cliente.length === 0) {
      return res.status(404).json({ message: 'Cliente no encontrado' })
    }
    res.json(cliente[0])
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener cliente', error: error.message })
  }
}

exports.create = async (req, res) => {
  try {
    const { nombre, email, telefono, direccion, ciudad } = req.body
    
    if (!nombre) {
      return res.status(400).json({ message: 'Nombre es requerido' })
    }

    const [result] = await pool.query(
      'INSERT INTO clientes (nombre, email, telefono, direccion, ciudad) VALUES (?, ?, ?, ?, ?)',
      [nombre, email || null, telefono || null, direccion || null, ciudad || null]
    )
    
    res.status(201).json({ id: result.insertId, nombre, email, telefono, direccion, ciudad })
  } catch (error) {
    res.status(500).json({ message: 'Error al crear cliente', error: error.message })
  }
}

exports.update = async (req, res) => {
  try {
    const { nombre, email, telefono, direccion, ciudad } = req.body
    
    const [result] = await pool.query(
      'UPDATE clientes SET nombre = ?, email = ?, telefono = ?, direccion = ?, ciudad = ? WHERE id = ?',
      [nombre, email, telefono, direccion, ciudad, req.params.id]
    )
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Cliente no encontrado' })
    }
    
    res.json({ message: 'Cliente actualizado' })
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar cliente', error: error.message })
  }
}

exports.delete = async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM clientes WHERE id = ?', [req.params.id])
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Cliente no encontrado' })
    }
    
    res.json({ message: 'Cliente eliminado' })
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar cliente', error: error.message })
  }
}
