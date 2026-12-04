import { Link } from "react-router-dom";
import "./Header.css";
const Header = () => {
  return (
    <>
      {/* <Link className="skip" to="#main">
        Saltar al contenido
      </Link> */}

      <header className="header">
        <input type="checkbox" id="nav-toggle" className="nav-toggle" hidden />
        <Link to="/" className="brand">
          <span className="brand-dot">◆</span>
          <span>MOVIE+</span>
        </Link>
        <label
          htmlFor="nav-toggle"
          className="hamburger"
          aria-label="Abrir menú"
        >
          <span></span>
        </label>

        <nav className="nav" id="nav" aria-label="Principal">
          <Link to="/" aria-current="page">
            Inicio
          </Link>
          <Link to="#">Películas</Link>
          <Link to="#">Series</Link>
          <Link to="#">Géneros</Link>
          <Link to="/contact">Contacto</Link>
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
          {/* <Link to="#" className="btn btn-primary">
            Mi cuenta
          </Link> */}
        </div>
      </header>
    </>
  );
};

export default Header;
