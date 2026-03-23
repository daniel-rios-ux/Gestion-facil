const express = require('express')
const cors = require('cors')
const morgan = require('morgan')

const app = express()

// Middleware
app.use(cors())
app.use(morgan('dev'))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Rutas
const authRoutes = require('./routes/auth.routes')
const ventasRoutes = require('./routes/ventas.routes')
const inventarioRoutes = require('./routes/inventario.routes')
const clientesRoutes = require('./routes/clientes.routes')

app.use('/api/auth', authRoutes)
app.use('/api/ventas', ventasRoutes)
app.use('/api/inventario', inventarioRoutes)
app.use('/api/clientes', clientesRoutes)

// Ruta de prueba
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Servidor funcionando correctamente' })
})

module.exports = app
