import { useEffect, useState } from "react";
import "./App.css";
import logo from "./assets/logo.png";
import certyfikat from "./assets/Certyfikat.png";

const technologies = [
  { icon: "🌐", name: "HTML5 & CSS3", level: "Zaawansowany", progress: 90 },
  { icon: "📜", name: "JavaScript (ES6+)", level: "Zaawansowany", progress: 85 },
  { icon: "⚛️", name: "React", level: "Zaawansowany", progress: 80 },
  { icon: "📱", name: "React Native", level: "Średnio zaawansowany", progress: 65 },
  { icon: "🔧", name: "Git & GitHub", level: "Średnio zaawansowany", progress: 75 },
  { icon: "🔌", name: "REST API", level: "Średnio zaawansowany", progress: 70 },
  { icon: "📐", name: "Responsive Web Design", level: "Zaawansowany", progress: 85 },
  { icon: "🚀", name: "Optymalizacja stron", level: "Średnio zaawansowany", progress: 70 },
];

const projects = [
  {
    label: "TaskMaster",
    title: "Aplikacja To-Do",
    description:
      "Prosta i intuicyjna aplikacja do zarządzania zadaniami z możliwością filtrowania, oznaczania jako ukończone oraz zapisywania stanu w localStorage.",
    tags: ["React", "JavaScript", "CSS3"],
  },
  {
    label: "WeatherDash",
    title: "Dashboard pogodowy",
    description:
      "Interaktywny dashboard wyświetlający aktualną pogodę oraz prognozę na podstawie geolokalizacji. Integracja z publicznym API pogodowym.",
    tags: ["JavaScript", "REST API", "HTML/CSS"],
  },
  {
    label: "Portfolio.dev",
    title: "Portfolio v1",
    description:
      "Strona osobista zawierająca animacje uruchamiane podczas przewijania, formularz kontaktowy oraz sekcję prezentującą umiejętności i projekty.",
    tags: ["React", "JavaScript", "CSS3"],
  },
];

function CheckIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [navScrolled, setNavScrolled] = useState(false);
  const [typedText, setTypedText] = useState("");

  useEffect(() => {
    const text = "console.log('Hello World');";
    let index = 0;

    const startTimer = window.setTimeout(() => {
      const typingTimer = window.setInterval(() => {
        index += 1;
        setTypedText(text.slice(0, index));

        if (index >= text.length) {
          window.clearInterval(typingTimer);
        }
      }, 60);
    }, 400);

    return () => window.clearTimeout(startTimer);
  }, []);

  useEffect(() => {
    const handleScroll = () => setNavScrolled(window.scrollY > 40);

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    window.alert("Wiadomość została wysłana!");
    event.currentTarget.reset();
  };

  return (
    <>
      <nav className={`nav ${navScrolled ? "scrolled" : ""}`}>
        <div className="container nav-container">
          <div>
          <img className="logo" src={logo} alt="Panie, to się ładuje!" />
          </div>

          <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
            <li><a href="#o-mnie" onClick={closeMenu}>O mnie</a></li>
            <li><a href="#stack" onClick={closeMenu}>Stack</a></li>
            {/*<li><a href="#projekty" onClick={closeMenu}>Projekty</a></li>*/}
            <li><a href="#kontakt" onClick={closeMenu}>Kontakt</a></li>
          </ul>

          <button
            type="button"
            className={`mobile-toggle ${menuOpen ? "active" : ""}`}
            aria-label="Otwórz lub zamknij menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((current) => !current)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      <header className="hero" id="start">
        <div className="container">
          <div className="hero-code">
            <span className="terminal-arrow">➜</span>
            <span>{typedText}</span>
            <span className="cursor" />
          </div>

          <h1>Cześć, jestem Dawid Grochowski</h1>

          <p className="lead">
            Fullstack JavaScript Developer. Tworzę nowoczesne aplikacje webowe
            i mobilne z naciskiem na czysty kod, wydajność i estetykę.
          </p>

          <div className="hero-actions">
            <a href="#kontakt" className="btn btn-primary">
              Skontaktuj się
            </a>
            {/*<a href="#projekty" className="btn btn-ghost">
              Zobacz projekty
            </a>*/}
          </div>
        </div>
      </header>

      <main>
        <section id="o-mnie">
          <div className="container">
            <div className="section-header reveal">
              <span className="section-label">O mnie</span>
              <h2>Kim jestem i czym się zajmuję</h2>
            </div>

            <div className="about-grid">
              <div className="reveal">
                <p>
                  Jestem programistą rozwijającym się przede wszystkim w
                  kierunku tworzenia stron oraz aplikacji internetowych.
                  Pracuję z technologiami JavaScript i stale poszerzam swoje
                  umiejętności, realizując własne projekty oraz poznając
                  nowoczesne rozwiązania wykorzystywane w branży IT.
                </p>

                <p className="paragraph-spacing">
                  Buduję aplikacje SPA, integruję je z REST API oraz tworzę
                  responsywne interfejsy dopasowane do urządzeń mobilnych.
                  Stawiam na czytelny kod, dobre praktyki i ciągły rozwój.
                </p>
              </div>

              <div className="reveal reveal-delay-1">
                <p>Podczas tworzenia projektów zwracam szczególną uwagę na:</p>

                <ul className="about-list">
                  <li><CheckIcon /> czysty i nowoczesny kod</li>
                  <li><CheckIcon /> szybkość działania i optymalizację</li>
                  <li><CheckIcon /> responsywność i dostępność</li>
                  <li><CheckIcon /> integrację z API i backendem</li>
                  <li><CheckIcon /> bezpieczeństwo aplikacji</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="stack">
          <div className="container">
            <div className="section-header reveal">
              <span className="section-label">Technologie</span>
              <h2>Mój stack technologiczny</h2>
            </div>

            <div className="stack-grid">
              {technologies.map((technology, index) => (
                <article
                  className="stack-card reveal"
                  style={{ transitionDelay: `${index * 0.05}s` }}
                  key={technology.name}
                >
                  <div className="stack-icon">{technology.icon}</div>
                  <div className="stack-name">{technology.name}</div>
                  <div className="stack-level">{technology.level}</div>
                  <div className="stack-bar">
                    <div style={{ width: `${technology.progress}%` }} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/*<section id="projekty">
          <div className="container">
            <div className="section-header reveal">
              <span className="section-label">Realizacje</span>
              <h2>Wybrane projekty</h2>
            </div>

            <div className="projects-grid">
              {projects.map((project, index) => (
                <article
                  className="project-card reveal"
                  style={{ transitionDelay: `${index * 0.1}s` }}
                  key={project.title}
                >
                  <div className="project-image">{project.label}</div>

                  <div className="project-body">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>

                    <div className="project-tags">
                      {project.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>

                    <div className="project-links">
                      <a href="#" className="btn btn-ghost">
                        Kod źródłowy
                      </a>
                      <a href="#" className="btn btn-primary">
                        Podgląd
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>*/}
        <section id="certificates">
          <div className="container">

            <div className="section-header">
      <span className="section-label">
        Certyfikaty
      </span>

              <h2>Moje certyfikaty</h2>

              <p>
                Potwierdzenie zdobytych umiejętności oraz ukończonych szkoleń.
              </p>
            </div>

            <div className="certificates-grid">

              <div className="certificate-card">

                <div className="certificate-icon">
                  🏆
                </div>

                <h3>JavaScript Developer</h3>

                <p className="certificate-company">
                  CodersLab
                </p>

                <p>
                  Intensywny kurs programowania JavaScript,
                  React, Git oraz pracy z API.
                </p>


               {/* <a href="#">
                  Zobacz certyfikat
                </a>*/}
                <img
                    src={certyfikat}
                    alt="Certyfikat JavaScript Developer"
                    className="certificate-image"
                />
              </div>

            </div>

          </div>
        </section>

        <section id="kontakt">
          <div className="container">
            <div className="section-header reveal">
              <span className="section-label">Kontakt</span>
              <h2>Porozmawiajmy o kodzie</h2>
              <p>
                Szukasz developera do projektu lub chcesz nawiązać współpracę?
                Skontaktuj się ze mną — pierwsza rozmowa jest
                niezobowiązująca.
              </p>
            </div>

            <div className="contact-grid">
              <div className="contact-info reveal">
               {/* <ContactRow
                  icon="✉️"
                  label="E-mail"
                  href="mailto:twoj-email@example.com"
                  text="twoj-email@example.com"
                />*/}
                <ContactRow
                  icon="📞"
                  label="Telefon"
                  href="tel:+48516459508"
                  text="+48 516 459 508"
                />
                {/*<ContactRow icon="📍" label="Lokalizacja" text="Polska" />*/}
                <ContactRow
                  icon="🐙"
                  label="GitHub"
                  href="https://github.com/dawid24214"
                  text="https://github.com/dawid24214"
                  external
                />
                <ContactRow
                  icon="💼"
                  label="LinkedIn"
                  href="https://www.linkedin.com/in/dawid-grochowski-3a0264322/"
                  text="https://www.linkedin.com/in/dawid-grochowski-3a0264322/"
                  external
                />
              </div>

              <form
                className="form reveal reveal-delay-2"
                onSubmit={handleSubmit}
              >
                <div className="form-group">
                  <label htmlFor="name">Imię</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Twoje imię"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">E-mail</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="adres@email.pl"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Wiadomość</label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Napisz kilka słów o projekcie..."
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary submit-button">
                  Wyślij wiadomość
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          <p className="footer-quote">
            „Kod powinien być pisany tak, jakby czytał go ktoś, kto wie gdzie
            mieszkasz.”
          </p>
          <p>
            © {new Date().getFullYear()} Dawid Grochowski. Wszystkie prawa
            zastrzeżone.
          </p>
        </div>
      </footer>
    </>
  );
}

function ContactRow({ icon, label, href, text, external = false }) {
  return (
    <div className="contact-row">
      <div className="contact-icon">{icon}</div>
      <div>
        <div className="contact-label">{label}</div>

        {href ? (
          <a
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
          >
            {text}
          </a>
        ) : (
          <span className="contact-text">{text}</span>
        )}
      </div>
    </div>
  );
}

export default App;