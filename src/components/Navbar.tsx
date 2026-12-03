export function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#" className="navbar-brand">
          Metrive
        </a>

        <nav className="navbar-links" aria-label="Navegación principal">
          <a href="#caracteristicas">Características</a>
          <a href="#empezar">Empezar</a>
        </nav>

        <a href="#empezar" className="btn btn-primary">
          Comenzar
        </a>
      </div>
    </header>
  )
}
