const pool = require('../config/database')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

// Controlador de autenticación
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ message: 'Email y contraseña son requeridos' })
    }

    // Buscar usuario
    const [usuarios] = await pool.query('SELECT * FROM usuarios WHERE email = ?', [email])

    if (usuarios.length === 0) {
      return res.status(401).json({ message: 'Email o contraseña incorrectos' })
    }

    const usuario = usuarios[0]

    // Verificar contraseña
    const esValida = await bcrypt.compare(password, usuario.password)

    if (!esValida) {
      return res.status(401).json({ message: 'Email o contraseña incorrectos' })
    }

    // Generar token
    const token = jwt.sign(
      { id: usuario.id, email: usuario.email, rol: usuario.rol },
      process.env.JWT_SECRET || 'secret123',
      { expiresIn: '24h' }
    )

    res.json({
      token,
      user: {
        id: usuario.id,
        nombre: usuario.nombre,
        email: usuario.email,
        telefono: usuario.telefono,
        fecha_nacimiento: usuario.fecha_nacimiento,
        tipo_negocio: usuario.tipo_negocio,
        rol: usuario.rol
      }
    })
  } catch (error) {
    res.status(500).json({ message: 'Error al iniciar sesión', error: error.message })
  }
}

exports.register = async (req, res) => {
  try {
    const { nombre, email, password, rol, telefono, fecha_nacimiento, tipo_negocio } = req.body

    if (!nombre || !email || !password) {
      return res.status(400).json({ message: 'Nombre, email y contraseña son requeridos' })
    }

    // Verificar si el usuario ya existe
    const [usuarios] = await pool.query('SELECT * FROM usuarios WHERE email = ?', [email])

    if (usuarios.length > 0) {
      return res.status(400).json({ message: 'El email ya está registrado' })
    }

    // Encriptar contraseña
    const hashedPassword = await bcrypt.hash(password, 10)

    // Crear usuario
    const [result] = await pool.query(
      'INSERT INTO usuarios (nombre, email, password, rol, telefono, fecha_nacimiento, tipo_negocio) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [nombre, email, hashedPassword, rol || 'vendedor', telefono || null, fecha_nacimiento || null, tipo_negocio || null]
    )

    res.status(201).json({
      message: 'Usuario registrado exitosamente',
      user: {
        id: result.insertId,
        nombre,
        email,
        telefono,
        fecha_nacimiento,
        tipo_negocio,
        rol: rol || 'vendedor'
      }
    })
  } catch (error) {
    res.status(500).json({ message: 'Error al registrar usuario', error: error.message })
  }
}

exports.logout = (req, res) => {
  res.json({ message: 'Sesión cerrada' })
}
