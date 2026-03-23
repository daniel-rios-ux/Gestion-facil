const pool = require('../config/database')

// Controlador de inventario
exports.getAll = async (req, res) => {
  try {
    const [productos] = await pool.query('SELECT * FROM productos')
    res.json(productos)
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener productos', error: error.message })
  }
}

exports.getById = async (req, res) => {
  try {
    const [producto] = await pool.query('SELECT * FROM productos WHERE id = ?', [req.params.id])
    if (producto.length === 0) {
      return res.status(404).json({ message: 'Producto no encontrado' })
    }
    res.json(producto[0])
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener producto', error: error.message })
  }
}

exports.create = async (req, res) => {
  try {
    const { nombre, descripcion, precio, cantidad, codigo } = req.body
    
    if (!nombre || !precio) {
      return res.status(400).json({ message: 'Nombre y precio son requeridos' })
    }

    const [result] = await pool.query(
      'INSERT INTO productos (nombre, descripcion, precio, cantidad, codigo) VALUES (?, ?, ?, ?, ?)',
      [nombre, descripcion || null, precio, cantidad || 0, codigo || null]
    )
    
    res.status(201).json({ id: result.insertId, nombre, descripcion, precio, cantidad, codigo })
  } catch (error) {
    res.status(500).json({ message: 'Error al crear producto', error: error.message })
  }
}

exports.update = async (req, res) => {
  try {
    const { nombre, descripcion, precio, cantidad, codigo } = req.body
    
    const [result] = await pool.query(
      'UPDATE productos SET nombre = ?, descripcion = ?, precio = ?, cantidad = ?, codigo = ? WHERE id = ?',
      [nombre, descripcion, precio, cantidad, codigo, req.params.id]
    )
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Producto no encontrado' })
    }
    
    res.json({ message: 'Producto actualizado' })
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar producto', error: error.message })
  }
}

exports.delete = async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM productos WHERE id = ?', [req.params.id])
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Producto no encontrado' })
    }
    
    res.json({ message: 'Producto eliminado' })
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar producto', error: error.message })
  }
}
