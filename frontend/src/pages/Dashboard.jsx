function Dashboard() {
  return (
    <div>
      <h2>Dashboard</h2>
      <p>Bienvenido al panel principal</p>
      <div className="dashboard-cards">
        <div className="card">
          <h3>📊 Ventas Totales</h3>
          <p>$0.00</p>
        </div>
        <div className="card">
          <h3>📦 Productos</h3>
          <p>0 productos</p>
        </div>
        <div className="card">
          <h3>👥 Clientes</h3>
          <p>0 clientes</p>
        </div>
        <div className="card">
          <h3>⚙️ Usuarios</h3>
          <p>0 usuarios</p>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
