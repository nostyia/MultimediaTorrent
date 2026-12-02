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
            <article className="card">
              <a href="#" className="card-media">
                <img
                  src="https://picsum.photos/seed/film01/400/600"
                  alt="Póster de Órbita Ciega"
                  loading="lazy"
                  width="400"
                  height="600"
                />
                <span className="badge">4.7</span>
                <span className="card-overlay" aria-hidden="true">
                  <span>▶</span>
                  <span>+</span>
                </span>
              </a>
              <div className="card-body">
                <h3 className="card-title">Órbita Ciega</h3>
                <p className="card-meta">2025 · Ciencia ficción</p>
              </div>
            </article>

            <article className="card">
              <a href="#" className="card-media">
                <img
                  src="https://picsum.photos/seed/film02/400/600"
                  alt="Póster de La Casa de Sal"
                  loading="lazy"
                  width="400"
                  height="600"
                />
                <span className="badge badge-hd">HD</span>
                <span className="card-overlay" aria-hidden="true">
                  <span>▶</span>
                  <span>+</span>
                </span>
              </a>
              <div className="card-body">
                <h3 className="card-title">La Casa de Sal</h3>
                <p className="card-meta">2024 · Drama</p>
              </div>
            </article>

            <article className="card">
              <a href="#" className="card-media">
                <img
                  src="https://picsum.photos/seed/film03/400/600"
                  alt="Póster de Noche en el Muelle 9"
                  loading="lazy"
                  width="400"
                  height="600"
                />
                <span className="badge">4.4</span>
                <span className="card-overlay" aria-hidden="true">
                  <span>▶</span>
                  <span>+</span>
                </span>
              </a>
              <div className="card-body">
                <h3 className="card-title">Noche en el Muelle 9</h3>
                <p className="card-meta">2025 · Thriller</p>
              </div>
            </article>

            <article className="card">
              <a href="#" className="card-media">
                <img
                  src="https://picsum.photos/seed/film04/400/600"
                  alt="Póster de El Último Faro"
                  loading="lazy"
                  width="400"
                  height="600"
                />
                <span className="badge badge-hd">HD</span>
                <span className="card-overlay" aria-hidden="true">
                  <span>▶</span>
                  <span>+</span>
                </span>
              </a>
              <div className="card-body">
                <h3 className="card-title">El Último Faro</h3>
                <p className="card-meta">2023 · Misterio</p>
              </div>
            </article>

            <article className="card">
              <a href="#" className="card-media">
                <img
                  src="https://picsum.photos/seed/film05/400/600"
                  alt="Póster de Kilómetro Cero"
                  loading="lazy"
                  width="400"
                  height="600"
                />
                <span className="badge">4.9</span>
                <span className="card-overlay" aria-hidden="true">
                  <span>▶</span>
                  <span>+</span>
                </span>
              </a>
              <div className="card-body">
                <h3 className="card-title">Kilómetro Cero</h3>
                <p className="card-meta">2025 · Acción</p>
              </div>
            </article>

            <article className="card">
              <a href="#" className="card-media">
                <img
                  src="https://picsum.photos/seed/film06/400/600"
                  alt="Póster de Verano de Ceniza"
                  loading="lazy"
                  width="400"
                  height="600"
                />
                <span className="badge badge-hd">HD</span>
                <span className="card-overlay" aria-hidden="true">
                  <span>▶</span>
                  <span>+</span>
                </span>
              </a>
              <div className="card-body">
                <h3 className="card-title">Verano de Ceniza</h3>
                <p className="card-meta">2024 · Drama</p>
              </div>
            </article>

            <article className="card">
              <a href="#" className="card-media">
                <img
                  src="https://picsum.photos/seed/film07/400/600"
                  alt="Póster de Protocolo Sombra"
                  loading="lazy"
                  width="400"
                  height="600"
                />
                <span className="badge">4.2</span>
                <span className="card-overlay" aria-hidden="true">
                  <span>▶</span>
                  <span>+</span>
                </span>
              </a>
              <div className="card-body">
                <h3 className="card-title">Protocolo Sombra</h3>
                <p className="card-meta">2025 · Thriller</p>
              </div>
            </article>

            <article className="card">
              <a href="#" className="card-media">
                <img
                  src="https://picsum.photos/seed/film08/400/600"
                  alt="Póster de Las Horas Huecas"
                  loading="lazy"
                  width="400"
                  height="600"
                />
                <span className="badge badge-hd">HD</span>
                <span className="card-overlay" aria-hidden="true">
                  <span>▶</span>
                  <span>+</span>
                </span>
              </a>
              <div className="card-body">
                <h3 className="card-title">Las Horas Huecas</h3>
                <p className="card-meta">2023 · Intriga</p>
              </div>
            </article>

            <article className="card">
              <a href="#" className="card-media">
                <img
                  src="https://picsum.photos/seed/film09/400/600"
                  alt="Póster de Cenizas de Neón"
                  loading="lazy"
                  width="400"
                  height="600"
                />
                <span className="badge">4.6</span>
                <span className="card-overlay" aria-hidden="true">
                  <span>▶</span>
                  <span>+</span>
                </span>
              </a>
              <div className="card-body">
                <h3 className="card-title">Cenizas de Neón</h3>
                <p className="card-meta">2025 · Cyberpunk</p>
              </div>
            </article>

            <article className="card">
              <a href="#" className="card-media">
                <img
                  src="https://picsum.photos/seed/film10/400/600"
                  alt="Póster de Un Tren sin Destino"
                  loading="lazy"
                  width="400"
                  height="600"
                />
                <span className="badge badge-hd">HD</span>
                <span className="card-overlay" aria-hidden="true">
                  <span>▶</span>
                  <span>+</span>
                </span>
              </a>
              <div className="card-body">
                <h3 className="card-title">Un Tren sin Destino</h3>
                <p className="card-meta">2024 · Aventura</p>
              </div>
            </article>

            <article className="card">
              <a href="#" className="card-media">
                <img
                  src="https://picsum.photos/seed/film11/400/600"
                  alt="Póster de El Jardín Sumergido"
                  loading="lazy"
                  width="400"
                  height="600"
                />
                <span className="badge">4.1</span>
                <span className="card-overlay" aria-hidden="true">
                  <span>▶</span>
                  <span>+</span>
                </span>
              </a>
              <div className="card-body">
                <h3 className="card-title">El Jardín Sumergido</h3>
                <p className="card-meta">2022 · Fantasía</p>
              </div>
            </article>

            <article className="card">
              <a href="#" className="card-media">
                <img
                  src="https://picsum.photos/seed/film12/400/600"
                  alt="Póster de Frecuencia Muerta"
                  loading="lazy"
                  width="400"
                  height="600"
                />
                <span className="badge">4.8</span>
                <span className="card-overlay" aria-hidden="true">
                  <span>▶</span>
                  <span>+</span>
                </span>
              </a>
              <div className="card-body">
                <h3 className="card-title">Frecuencia Muerta</h3>
                <p className="card-meta">2025 · Terror</p>
              </div>
            </article>

            <article className="card">
              <a href="#" className="card-media">
                <img
                  src="https://picsum.photos/seed/film13/400/600"
                  alt="Póster de Bajo el Asfalto"
                  loading="lazy"
                  width="400"
                  height="600"
                />
                <span className="badge badge-hd">HD</span>
                <span className="card-overlay" aria-hidden="true">
                  <span>▶</span>
                  <span>+</span>
                </span>
              </a>
              <div className="card-body">
                <h3 className="card-title">Bajo el Asfalto</h3>
                <p className="card-meta">2024 · Crimen</p>
              </div>
            </article>

            <article className="card">
              <a href="#" className="card-media">
                <img
                  src="https://picsum.photos/seed/film14/400/600"
                  alt="Póster de La Chica del Séptimo Piso"
                  loading="lazy"
                  width="400"
                  height="600"
                />
                <span className="badge">4.3</span>
                <span className="card-overlay" aria-hidden="true">
                  <span>▶</span>
                  <span>+</span>
                </span>
              </a>
              <div className="card-body">
                <h3 className="card-title">La Chica del Séptimo Piso</h3>
                <p className="card-meta">2023 · Romance</p>
              </div>
            </article>

            <article className="card">
              <a href="#" className="card-media">
                <img
                  src="https://picsum.photos/seed/film15/400/600"
                  alt="Póster de Distrito 14"
                  loading="lazy"
                  width="400"
                  height="600"
                />
                <span className="badge">4.5</span>
                <span className="card-overlay" aria-hidden="true">
                  <span>▶</span>
                  <span>+</span>
                </span>
              </a>
              <div className="card-body">
                <h3 className="card-title">Distrito 14</h3>
                <p className="card-meta">2025 · Acción</p>
              </div>
            </article>

            <article className="card">
              <a href="#" className="card-media">
                <img
                  src="https://picsum.photos/seed/film16/400/600"
                  alt="Póster de Silencio en Blanco"
                  loading="lazy"
                  width="400"
                  height="600"
                />
                <span className="badge badge-hd">HD</span>
                <span className="card-overlay" aria-hidden="true">
                  <span>▶</span>
                  <span>+</span>
                </span>
              </a>
              <div className="card-body">
                <h3 className="card-title">Silencio en Blanco</h3>
                <p className="card-meta">2024 · Suspense</p>
              </div>
            </article>

            <article className="card">
              <a href="#" className="card-media">
                <img
                  src="https://picsum.photos/seed/film17/400/600"
                  alt="Póster de El Coleccionista de Sombras"
                  loading="lazy"
                  width="400"
                  height="600"
                />
                <span className="badge">4.0</span>
                <span className="card-overlay" aria-hidden="true">
                  <span>▶</span>
                  <span>+</span>
                </span>
              </a>
              <div className="card-body">
                <h3 className="card-title">El Coleccionista de Sombras</h3>
                <p className="card-meta">2022 · Terror</p>
              </div>
            </article>

            <article className="card">
              <a href="#" className="card-media">
                <img
                  src="https://picsum.photos/seed/film18/400/600"
                  alt="Póster de Ruta 47"
                  loading="lazy"
                  width="400"
                  height="600"
                />
                <span className="badge">4.6</span>
                <span className="card-overlay" aria-hidden="true">
                  <span>▶</span>
                  <span>+</span>
                </span>
              </a>
              <div className="card-body">
                <h3 className="card-title">Ruta 47</h3>
                <p className="card-meta">2025 · Road movie</p>
              </div>
            </article>

            <article className="card">
              <a href="#" className="card-media">
                <img
                  src="https://picsum.photos/seed/film19/400/600"
                  alt="Póster de Mar de Cristal"
                  loading="lazy"
                  width="400"
                  height="600"
                />
                <span className="badge badge-hd">HD</span>
                <span className="card-overlay" aria-hidden="true">
                  <span>▶</span>
                  <span>+</span>
                </span>
              </a>
              <div className="card-body">
                <h3 className="card-title">Mar de Cristal</h3>
                <p className="card-meta">2023 · Documental</p>
              </div>
            </article>

            <article className="card">
              <a href="#" className="card-media">
                <img
                  src="https://picsum.photos/seed/film20/400/600"
                  alt="Póster de Al Final del Pasillo"
                  loading="lazy"
                  width="400"
                  height="600"
                />
                <span className="badge">4.4</span>
                <span className="card-overlay" aria-hidden="true">
                  <span>▶</span>
                  <span>+</span>
                </span>
              </a>
              <div className="card-body">
                <h3 className="card-title">Al Final del Pasillo</h3>
                <p className="card-meta">2025 · Terror</p>
              </div>
            </article>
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
