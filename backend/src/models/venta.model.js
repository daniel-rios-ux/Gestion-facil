// Modelo de Venta
const pool = require('../config/database')

class Venta {
  static async findAll() {
    const connection = await pool.getConnection()
    try {
      const [rows] = await connection.query('SELECT * FROM ventas')
      return rows
    } finally {
      connection.release()
    }
  }

  static async findById(id) {
    const connection = await pool.getConnection()
    try {
      const [rows] = await connection.query('SELECT * FROM ventas WHERE id = ?', [id])
      return rows[0]
    } finally {
      connection.release()
    }
  }

  static async create(ventaData) {
    const connection = await pool.getConnection()
    try {
      const [result] = await connection.query('INSERT INTO ventas SET ?', ventaData)
      return result.insertId
    } finally {
      connection.release()
    }
  }
}

module.exports = Venta
