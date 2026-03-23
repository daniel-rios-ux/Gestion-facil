// Modelo de Cliente
const pool = require('../config/database')

class Cliente {
  static async findAll() {
    const connection = await pool.getConnection()
    try {
      const [rows] = await connection.query('SELECT * FROM clientes')
      return rows
    } finally {
      connection.release()
    }
  }

  static async findById(id) {
    const connection = await pool.getConnection()
    try {
      const [rows] = await connection.query('SELECT * FROM clientes WHERE id = ?', [id])
      return rows[0]
    } finally {
      connection.release()
    }
  }

  static async create(clienteData) {
    const connection = await pool.getConnection()
    try {
      const [result] = await connection.query('INSERT INTO clientes SET ?', clienteData)
      return result.insertId
    } finally {
      connection.release()
    }
  }
}

module.exports = Cliente
