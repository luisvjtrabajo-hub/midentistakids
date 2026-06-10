import logo from "../Logo.jpeg";

const heroImage =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDUQAXMikzCUvRFNOlqzKACmtFuOF4R3UdZvPGG6ve5GiMFF9_Oa8Ic0lqqh7EmXHegCrXfE_pfTUgMPelS8EQTnIzDsBqPh37sXmzoGEpSSpnLShBoVMMQUdm51vMnVEtDQbm_F44zZTqr4p9xc-ruTAiOAhPwIuRuQaGTl0HYKFggnlf0MVB2cJgbdzmKWQrHqp2Ie5fGxZSPaENyeg-aDUYUDvbAj1Oc2qJKuUeYZFaHPvVtL92DykI9e2BjZG5ydbLldWDyjWs";

const mapImage =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBVWrKEbtd6OcbN6A1ymAvqQDwcX1ON_ZutXcdkiPsfor6TckDR4tPVijwCj1uhvD_XKVPZtYZFkQuzvJJM2LIZYz7uQkpKryW-_WBstStfzmoxl_k-UL86x5VERrHB4-ngwWztE5UtC-bAJv9qO4RuS-EJpcM7bTKIIoVpERBz6bs8JbgdUvj4H8wG8STo41SUb4EBVxYB85R7Gri-iYFLMjwtfZUsxjms2M7lsqG0gLTu7nqVEoOgypglLPKTc80-SYceG4s6fNI";

const whatsappUrl = "https://wa.me/51998607453";

const navItems = [
  { label: "Inicio", href: "#home", active: true, icon: "home" },
  { label: "Servicios", href: "#services", icon: "medical_services" },
  { label: "Nosotros", href: "#about", icon: "groups" },
  { label: "Testimonios", href: "#testimonials", icon: "reviews" },
];

const services = [
  {
    title: "Limpieza Dental",
    text: "Eliminamos la placa y protegemos sus dientes con un toque de frescura y diversion.",
    icon: "clean_hands",
    tone: "primary",
  },
  {
    title: "Ortodoncia Infantil",
    text: "Alineamos sonrisas desde temprana edad con los tratamientos mas modernos y comodos.",
    icon: "dentistry",
    tone: "secondary",
  },
  {
    title: "Prevencion",
    text: "Sellantes y fluor para mantener las caries lejos de las sonrisas de tus pequenos.",
    icon: "health_and_safety",
    tone: "tertiary",
  },
  {
    title: "Odontologia Divertida",
    text: "Un entorno libre de miedos con juegos y tecnologia disenada para distraer y relajar.",
    icon: "mood",
    tone: "accent",
  },
];

const benefits = [
  "Especialistas en trato infantil",
  "Tecnologia de punta sin dolor",
  "Ambiente tematico y seguro",
];

const testimonials = [
  {
    name: "Mariana Gomez",
    role: "Mama de Mateo",
    quote:
      "Mis hijos aman ir al dentista gracias a ellos. Coco el cocodrilo hace que todo sea muy ameno y los doctores son increibles.",
  },
  {
    name: "Roberto Salas",
    role: "Papa de Sofia",
    quote:
      "La tecnologia que usan es de otro mundo, mi hija ni se entero cuando le pusieron la anestesia. Super recomendado!",
  },
  {
    name: "Elena Martinez",
    role: "Mama de Leo",
    quote:
      "Excelente atencion desde que entras. El lugar es muy limpio y los ninos se entretienen mucho en la sala de espera.",
  },
];

const contacts = [
  {
    title: "Ubicacion",
    text: "Ica, Peru",
    icon: "location_on",
    tone: "primary",
  },
  {
    title: "Telefono",
    text: "+51 998 607 453",
    icon: "phone",
    tone: "secondary",
  },
];

function Icon({ name, filled = false }) {
  return (
    <span className={`material-symbols-outlined${filled ? " filled" : ""}`}>
      {name}
    </span>
  );
}

function WhatsAppLogo() {
  return (
    <svg
      aria-hidden="true"
      className="whatsapp-svg"
      viewBox="0 0 32 32"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill="#FFFFFF"
        d="M19.11 17.21c-.27-.13-1.57-.77-1.81-.85-.24-.09-.42-.13-.6.13-.18.27-.69.85-.85 1.02-.16.18-.31.2-.58.07-.27-.13-1.12-.41-2.14-1.31-.79-.7-1.33-1.57-1.48-1.83-.16-.27-.02-.41.11-.54.12-.12.27-.31.4-.47.13-.16.18-.27.27-.45.09-.18.04-.34-.02-.47-.07-.13-.6-1.44-.82-1.97-.21-.5-.43-.43-.6-.44h-.51c-.18 0-.47.07-.72.34-.24.27-.94.92-.94 2.25 0 1.33.97 2.61 1.11 2.79.13.18 1.9 2.9 4.6 4.07.64.28 1.15.45 1.54.57.65.21 1.24.18 1.71.11.52-.08 1.57-.64 1.79-1.26.22-.63.22-1.16.16-1.27-.07-.12-.24-.18-.51-.31Z"
      />
      <path
        fill="#FFFFFF"
        d="M16.03 3.2c-7.06 0-12.79 5.7-12.79 12.73 0 2.25.59 4.45 1.71 6.38L3.2 28.8l6.67-1.74a12.84 12.84 0 0 0 6.16 1.57h.01c7.06 0 12.79-5.7 12.79-12.73S23.09 3.2 16.03 3.2Zm0 23.28h-.01a10.7 10.7 0 0 1-5.45-1.49l-.39-.23-3.96 1.03 1.06-3.85-.25-.4a10.56 10.56 0 0 1-1.63-5.63c0-5.87 4.8-10.65 10.7-10.65 2.85 0 5.53 1.11 7.55 3.12a10.54 10.54 0 0 1 3.13 7.52c0 5.87-4.8 10.65-10.7 10.65Z"
      />
    </svg>
  );
}

function App() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="app-shell">
      <nav className="top-nav">
        <div className="container nav-inner">
          <a className="brand" href="#home">
            <img alt="Logo Mi Dentista Kids" className="brand-logo" src={logo} />
            <span className="brand-text">Mi Dentista Kids</span>
          </a>

          <div className="nav-links">
            {navItems.map((item) => (
              <a
                key={item.label}
                className={item.active ? "nav-link active" : "nav-link"}
                href={item.href}
              >
                {item.label}
              </a>
            ))}
          </div>

          <a className="btn btn-primary btn-small" href={whatsappUrl} target="_blank" rel="noreferrer">
            Agendar por WhatsApp
          </a>
        </div>
      </nav>

      <main>
        <section className="hero-section reveal" id="home">
          <div className="container hero-grid">
            <div className="hero-copy">
              <h1>
                Tu aventura hacia una <span>sonrisa brillante</span> comienza aqui
              </h1>
              <p>
                Odontopediatria con pasion y diversion. Transformamos cada visita
                en una experiencia magica para tus pequenos aventureros.
              </p>

              <div className="hero-actions">
                <a className="btn btn-primary" href={whatsappUrl} target="_blank" rel="noreferrer">
                  <Icon name="calendar_today" />
                  Agendar por WhatsApp
                </a>
                <a className="btn btn-outline" href="#about">
                  Conocer mas
                </a>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-glow hero-glow-primary" />
              <div className="hero-glow hero-glow-secondary" />
              <div className="hero-photo-frame">
                <img
                  alt="Happy child at dentist"
                  className="hero-photo"
                  src={heroImage}
                />
              </div>

              <div className="hero-badge floating">
                <div className="hero-badge-icon">
                  <Icon name="thumb_up" />
                </div>
                <div>
                  <p className="hero-badge-title">99% Padres Felices</p>
                  <p className="hero-badge-text">Confianza Garantizada</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section reveal" id="services">
          <div className="container">
            <div className="section-heading centered">
              <h2>Nuestros Servicios</h2>
              <p>
                Cuidado dental disenado especialmente para cada etapa del
                crecimiento
              </p>
            </div>

            <div className="services-grid">
              {services.map((service) => (
                <article
                  key={service.title}
                  className={`service-card ${service.tone}`}
                >
                  <div className={`service-icon ${service.tone}`}>
                    <Icon name={service.icon} filled />
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-muted reveal" id="about">
          <div className="container about-grid">
            <div className="about-visual">
              <div className="about-visual-glow" />
              <img alt="Mascota Coco el Cocodrilo" className="about-logo floating" src={logo} />
            </div>

            <div className="about-copy">
              <span className="pill-tag">Conoce a Coco</span>
              <h2>Pasion por tu Sonrisa!</h2>
              <p>
                En Mi Dentista Kids, creemos que la salud dental debe ser una
                aventura, no una tarea. Nuestro equipo esta comprometido con la
                excelencia clinica mientras mantenemos un corazon de nino.
              </p>

              <ul className="benefit-list">
                {benefits.map((item) => (
                  <li key={item}>
                    <Icon name="check_circle" filled />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="stats-row">
                <article className="stat-card">
                  <strong>15+</strong>
                  <span>Anos Experiencia</span>
                </article>
                <article className="stat-card">
                  <strong>5k+</strong>
                  <span>Pequenos Pacientes</span>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="section reveal" id="testimonials">
          <div className="container">
            <div className="section-heading centered">
              <h2>Lo que dicen los papas</h2>
            </div>

            <div className="testimonials-grid">
              {testimonials.map((item) => (
                <article key={item.name} className="testimonial-card">
                  <div className="quote-mark">
                    <Icon name="format_quote" />
                  </div>

                  <div className="stars">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Icon key={`${item.name}-${index}`} name="star" filled />
                    ))}
                  </div>

                  <p className="testimonial-text">"{item.quote}"</p>

                  <div className="testimonial-author">
                    <div className="author-avatar" />
                    <div>
                      <strong>{item.name}</strong>
                      <p>{item.role}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-white reveal" id="contact">
          <div className="container contact-grid">
            <div className="contact-copy contact-copy-full">
              <h2>Contactanos hoy!</h2>
              <p>
                Estamos listos para recibir a tu familia en nuestra clinica
                tematica. Envianos un mensaje o visitanos.
              </p>

              <div className="contact-list">
                {contacts.map((item) => (
                  <article key={item.title} className="contact-item">
                    <div className={`contact-icon ${item.tone}`}>
                      <Icon name={item.icon} />
                    </div>
                    <div>
                      <strong>{item.title}</strong>
                      <p>{item.text}</p>
                    </div>
                  </article>
                ))}
              </div>

              <div className="map-frame">
                <img alt="Map Location" className="map-image" src={mapImage} />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <strong>Mi Dentista Kids</strong>
            <p>Transformando sonrisas con amor y diversion en cada rincon.</p>
          </div>

          <div className="footer-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <a href="#support">Contact Support</a>
            <a className="footer-accent" href="#emergency">
              Emergency Care
            </a>
          </div>

          <div className="footer-end">
            <div className="social-links">
              <a aria-label="Chat" href="#chat">
                <Icon name="face_nod" />
              </a>
              <a aria-label="Instagram" href="#instagram">
                <Icon name="photo_camera" />
              </a>
            </div>
            <p>{`© ${currentYear} Mi Dentista Kids - Pasion por tu Sonrisa!`}</p>
          </div>
        </div>
      </footer>

      <nav className="mobile-bottom-nav" aria-label="Navegacion movil">
        {navItems.map((item) => (
          <a
            key={`mobile-${item.label}`}
            className={item.active ? "mobile-nav-item active" : "mobile-nav-item"}
            href={item.href}
          >
            <Icon name={item.icon} filled={item.active} />
            <span>{item.label}</span>
          </a>
        ))}
      </nav>

      <a
        className="fab whatsapp-fab"
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Abrir WhatsApp"
      >
        <WhatsAppLogo />
        <span className="fab-tooltip">Escribenos por WhatsApp</span>
      </a>
    </div>
  );
}

export default App;
