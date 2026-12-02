import "./Header.css";
const Header = () => {
  return (
    <>
      <a className="skip" href="#main">
        Saltar al contenido
      </a>

      <header className="header">
        <input type="checkbox" id="nav-toggle" className="nav-toggle" hidden />
        <a href="/" className="brand">
          <span className="brand-dot">◆</span>
          <span>MOVIE+</span>
        </a>
        <label
          htmlFor="nav-toggle"
          className="hamburger"
          aria-label="Abrir menú"
        >
          <span></span>
        </label>

        <nav className="nav" id="nav" aria-label="Principal">
          <a href="/" aria-current="page">
            Inicio
          </a>
          <a href="#">Películas</a>
          <a href="#">Series</a>
          <a href="#">Géneros</a>
          <a href="contacto.html">Contacto</a>
        </nav>

        <div className="header-tools">
          <form className="search" role="search">
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7"></circle>
              <path d="m20 20-3.5-3.5"></path>
            </svg>
            <input
              type="search"
              placeholder="Buscar películas…"
              aria-label="Buscar películas"
            />
          </form>
          <a href="#" className="btn btn-primary">
            Mi cuenta
          </a>
        </div>
      </header>
    </>
  );
};

export default Header;
