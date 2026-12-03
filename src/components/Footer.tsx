export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>© {year} Metrive. Todos los derechos reservados.</span>
        <div className="footer-links">
          <a href="#caracteristicas">Características</a>
          <a href="#empezar">Contacto</a>
        </div>
      </div>
    </footer>
  )
}
