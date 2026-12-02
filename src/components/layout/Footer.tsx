import "./Footer.css";
const Footer = () => {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <a
              href="index.html"
              className="brand"
              style={{ marginBottom: ".8rem" }}
            >
              <span className="brand-dot">◆</span>
              <span>MOVIE+</span>
            </a>
            <p>
              Catálogo de cine en streaming con estrenos semanales, listas
              propias y calidad hasta 4K.
            </p>
          </div>
          <div>
            <h3>Explorar</h3>
            <ul>
              <li>
                <a href="#">Películas</a>
              </li>
              <li>
                <a href="#">Series</a>
              </li>
              <li>
                <a href="#">Géneros</a>
              </li>
              <li>
                <a href="#">Próximos estrenos</a>
              </li>
            </ul>
          </div>
          <div>
            <h3>Compañía</h3>
            <ul>
              <li>
                <a href="contacto.html">Contacto</a>
              </li>
              <li>
                <a href="#">Sobre nosotros</a>
              </li>
              <li>
                <a href="#">Prensa</a>
              </li>
              <li>
                <a href="#">Privacidad</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 MOVIE+</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
