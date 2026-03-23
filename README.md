# Gestión Fácil - Sistema de Facturación

Un sistema moderno de facturación y gestión de inventario con interfaz web responsiva.

## Características

- ✅ Gestión de ventas
- ✅ Control de inventario
- ✅ Administración de clientes
- ✅ Autenticación de usuarios
- ✅ Dashboard con análisis
- ✅ Base de datos MySQL

## Estructura del Proyecto

```
gestion-facil/
├── frontend/          # Aplicación React/Vite
├── backend/           # API Node.js/Express
├── database/          # Scripts SQL
└── docs/              # Documentación
```

## Requisitos Previos

- Node.js 16+
- npm o yarn
- MySQL 5.7+

## Instalación

### Backend

```bash
cd backend
npm install
cp .env.example .env
# Editar .env con tus configuraciones
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Base de Datos

```bash
mysql -u root -p < database/gestion_facil.sql
```

## Uso

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000
- **Health Check**: http://localhost:3000/api/health

## API Endpoints

### Autenticación
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/register` - Registrarse
- `POST /api/auth/logout` - Cerrar sesión

### Ventas
- `GET /api/ventas` - Obtener todas las ventas
- `GET /api/ventas/:id` - Obtener venta por ID
- `POST /api/ventas` - Crear venta
- `PUT /api/ventas/:id` - Actualizar venta
- `DELETE /api/ventas/:id` - Eliminar venta

### Inventario
- `GET /api/inventario` - Obtener productos
- `GET /api/inventario/:id` - Obtener producto por ID
- `POST /api/inventario` - Crear producto
- `PUT /api/inventario/:id` - Actualizar producto
- `DELETE /api/inventario/:id` - Eliminar producto

### Clientes
- `GET /api/clientes` - Obtener clientes
- `GET /api/clientes/:id` - Obtener cliente por ID
- `POST /api/clientes` - Crear cliente
- `PUT /api/clientes/:id` - Actualizar cliente
- `DELETE /api/clientes/:id` - Eliminar cliente

## Licencia

MIT
