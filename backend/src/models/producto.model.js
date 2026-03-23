// Modelo de Producto
const pool = require('../config/database')

class Producto {
  static async findAll() {
    const connection = await pool.getConnection()
    try {
      const [rows] = await connection.query('SELECT * FROM productos')
      return rows
    } finally {
      connection.release()
    }
  }

  static async findById(id) {
    const connection = await pool.getConnection()
    try {
      const [rows] = await connection.query('SELECT * FROM productos WHERE id = ?', [id])
      return rows[0]
    } finally {
      connection.release()
    }
  }

  static async create(productData) {
    const connection = await pool.getConnection()
    try {
      const [result] = await connection.query('INSERT INTO productos SET ?', productData)
      return result.insertId
    } finally {
      connection.release()
    }
  }
}

module.exports = Producto
