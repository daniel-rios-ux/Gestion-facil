// Modelo de Usuario
const pool = require('../config/database')

class Usuario {
  static async findById(id) {
    const connection = await pool.getConnection()
    try {
      const [rows] = await connection.query('SELECT * FROM usuarios WHERE id = ?', [id])
      return rows[0]
    } finally {
      connection.release()
    }
  }

  static async findByEmail(email) {
    const connection = await pool.getConnection()
    try {
      const [rows] = await connection.query('SELECT * FROM usuarios WHERE email = ?', [email])
      return rows[0]
    } finally {
      connection.release()
    }
  }

  static async create(userData) {
    const connection = await pool.getConnection()
    try {
      const [result] = await connection.query('INSERT INTO usuarios SET ?', userData)
      return result.insertId
    } finally {
      connection.release()
    }
  }
}

module.exports = Usuario
