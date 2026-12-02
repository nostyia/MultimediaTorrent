import { MoviesData } from "../MoviesData";
import "./Main.css";
const Main = () => {
  return (
    <>
      <main id="main">
        <section className="hero">
          <img
            src="https://picsum.photos/seed/hero-cinema/1600/900"
            alt=""
            width="1600"
            height="900"
          />
          <div className="wrap hero-inner">
            <p className="tag">Estreno destacado</p>
            <h1>Órbita Ciega</h1>
            <div className="hero-meta">
              <span className="pill pill-score">★ 4.7</span>
              <span>2025</span>
              <span>·</span>
              <span>Ciencia ficción</span>
              <span>·</span>
              <span>2 h 14 min</span>
            </div>
            <p>
              Una tripulación en órbita terrestre pierde contacto con el control
              de misión y descubre que el silencio no fue un accidente.
            </p>
            <div className="hero-actions">
              <a href="#" className="btn btn-primary">
                ▶ Reproducir
              </a>
              <a href="#" className="btn btn-ghost">
                + Mi lista
              </a>
            </div>
          </div>
        </section>

        <section className="section wrap" aria-labelledby="ultimos">
          <div className="section-head">
            <div>
              <h2 id="ultimos">Últimas 20 añadidas</h2>
              <p>Recién incorporadas al catálogo · actualizado hoy</p>
            </div>
          </div>

          <div className="chips" role="group" aria-label="Filtrar por género">
            <button className="chip is-active" type="button">
              Todas
            </button>
            <button className="chip" type="button">
              Acción
            </button>
            <button className="chip" type="button">
              Terror
            </button>
            <button className="chip" type="button">
              Thriller
            </button>
            <button className="chip" type="button">
              Drama
            </button>
            <button className="chip" type="button">
              Ciencia ficción
            </button>
            <button className="chip" type="button">
              Documental
            </button>
          </div>

          <div className="grid" style={{ marginTop: "1.5rem" }}>
            <MoviesData />
          </div>

          <nav className="pagination" aria-label="Paginación">
            <a href="#" aria-current="page">
              1
            </a>
            <a href="#">2</a>
            <a href="#">3</a>
            <a href="#">4</a>
            <a href="#" aria-label="Página siguiente">
              →
            </a>
          </nav>
        </section>
      </main>
    </>
  );
};

export default Main;
