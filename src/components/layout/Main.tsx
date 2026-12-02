import type { ReactNode } from "react";
import "./Main.css";

interface MainProp {
  children: ReactNode;
}

const Main = ({ children }: MainProp) => {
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

        {children}
      </main>
    </>
  );
};

export default Main;
