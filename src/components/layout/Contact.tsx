import "./Contact.css";
const Contact = () => {
  return (
    <main id="main" className="wrap">
      <div className="page-head">
        <p className="tag">Atención al usuario</p>
        <h1>Hablemos</h1>
        <p>
          Resolvemos dudas técnicas, escuchamos sugerencias de catálogo y
          atendemos peticiones de prensa. Tiempo medio de respuesta: 24 h
          laborables.
        </p>
      </div>

      <div className="contact-layout">
        <section className="card-panel" aria-labelledby="form-title">
          <h2
            id="form-title"
            style={{ fontSize: "1.15rem", marginBottom: "1.2rem" }}
          >
            Envíanos un mensaje
          </h2>

          <form className="form-grid" action="#" method="post">
            <div className="field">
              <label htmlFor="nombre">
                Nombre <span className="req">*</span>
              </label>
              <input
                id="nombre"
                name="nombre"
                type="text"
                placeholder="Tu nombre"
                required
              />
            </div>
            <div className="field">
              <label htmlFor="email">
                Email <span className="req">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="tu@email.com"
                required
              />
            </div>
            <div className="field">
              <label htmlFor="asunto">
                Asunto <span className="req">*</span>
              </label>
              <select id="asunto" name="asunto" required>
                <option value="" selected disabled>
                  Selecciona una opción
                </option>
                <option>Soporte técnico</option>
                <option>Sugerencia de película</option>
                <option>Facturación y suscripción</option>
                <option>Prensa y colaboraciones</option>
                <option>Otro</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="tel">
                Teléfono <span className="hint">(opcional)</span>
              </label>
              <input
                id="tel"
                name="tel"
                type="tel"
                placeholder="+34 600 000 000"
              />
            </div>
            <div className="field field-full">
              <label htmlFor="mensaje">
                Mensaje <span className="req">*</span>
              </label>
              <textarea
                id="mensaje"
                name="mensaje"
                placeholder="Cuéntanos en qué podemos ayudarte…"
                required
              ></textarea>
              <p className="hint">
                Máximo 800 caracteres. Incluye tu email de cuenta si el problema
                es técnico.
              </p>
            </div>
            <div className="field field-full">
              <label className="check" htmlFor="privacidad">
                <input
                  id="privacidad"
                  name="privacidad"
                  type="checkbox"
                  required
                />
                <span>
                  He leído y acepto la política de privacidad y el tratamiento
                  de mis datos para gestionar esta solicitud.
                </span>
              </label>
            </div>
            <div className="field field-full">
              <button
                className="btn btn-primary"
                type="submit"
                style={{ justifySelf: "start" }}
              >
                Enviar mensaje
              </button>
            </div>
          </form>
        </section>

        <aside className="card-panel" aria-labelledby="info-title">
          <h2
            id="info-title"
            style={{ fontSize: "1.15rem", marginBottom: "1.2rem" }}
          >
            Datos de contacto
          </h2>
          <ul className="info-list">
            <li className="info-item">
              <span className="ico" aria-hidden="true">
                ✉
              </span>
              <div>
                <strong>Email</strong>
                <span>soporte@cinescope.demo</span>
              </div>
            </li>
            <li className="info-item">
              <span className="ico" aria-hidden="true">
                ☎
              </span>
              <div>
                <strong>Teléfono</strong>
                <span>+34 900 123 456</span>
              </div>
            </li>
            <li className="info-item">
              <span className="ico" aria-hidden="true">
                ◷
              </span>
              <div>
                <strong>Horario</strong>
                <span>Lun–Vie · 9:00 a 18:00</span>
              </div>
            </li>
            <li className="info-item">
              <span className="ico" aria-hidden="true">
                ⌖
              </span>
              <div>
                <strong>Oficinas</strong>
                <span>Calle Gran Vía 28, Madrid</span>
              </div>
            </li>
          </ul>
          <div
            className="map"
            role="img"
            aria-label="Mapa de ubicación de las oficinas"
          >
            <span>Vista de mapa · Madrid</span>
          </div>
        </aside>
      </div>
    </main>
  );
};

export default Contact;
