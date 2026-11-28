"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Facebook,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Trophy,
  Users,
  X,
  GraduationCap,
  Dribbble,
  Volleyball,
  Goal,
  Send,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const courts = [
  {
    name: "Cancha de futsal",
    sport: "FUTSAL",
    detail:
      "Espacio preparado para partidos recreativos y encuentros entre equipos.",
    size: "Consultar dimensiones",
    image:
      "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1400&q=85",
  },
  {
    name: "Cancha de vóley",
    sport: "VÓLEY",
    detail:
      "Un espacio para entrenamientos, partidos y encuentros recreativos.",
    size: "Consultar dimensiones",
    image:
      "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?auto=format&fit=crop&w=1400&q=85",
  },
  {
    name: "Cancha de hockey",
    sport: "HOCKEY",
    detail: "Instalaciones para la práctica y el desarrollo de la disciplina.",
    size: "Consultar dimensiones",
    image:
      "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=1400&q=85",
  },
];

const tournaments = [
  {
    title: "Torneo Apertura",
    tag: "PRIMERA PARTE DEL AÑO",
    description:
      "La competencia que abre la temporada. Una nueva oportunidad para que los equipos se encuentren, compitan y busquen el campeonato.",
    details: [
      "Inscripciones por categoría",
      "Modalidades F7 y F11",
      "Ramas masculina y femenina",
    ],
    status: "Próximamente",
  },
  {
    title: "Torneo Clausura",
    tag: "SEGUNDA PARTE DEL AÑO",
    description:
      "La segunda gran cita de la temporada. Nuevos desafíos, encuentros decisivos y toda la emoción de la competencia.",
    details: [
      "Inscripciones por categoría",
      "Modalidades F7 y F11",
      "Ramas masculina y femenina",
    ],
    status: "Próximamente",
  },
  {
    title: "Torneo de Verano",
    tag: "TEMPORADA DE VERANO",
    description:
      "El fútbol no se toma vacaciones. Disfrutá de una competencia especial para mantener viva la pasión durante el verano.",
    details: [
      "Formato sujeto a convocatoria",
      "Categorías a confirmar",
      "Fechas a confirmar",
    ],
    status: "Próximamente",
  },
];

const navItems = [
  ["Inicio", "#inicio"],
  ["Torneos", "#torneos"],
  ["Alquileres", "#alquileres"],
  ["Escuelita", "#escuelita"],
  ["Contacto", "#contacto"],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [courtIndex, setCourtIndex] = useState(0);
  const [reservationSent, setReservationSent] = useState(false);
  const [schoolSent, setSchoolSent] = useState(false);
  const [activeTournament, setActiveTournament] = useState(0);

  const currentCourt = courts[courtIndex];
  const nextCourt = () => setCourtIndex((i) => (i + 1) % courts.length);
  const prevCourt = () =>
    setCourtIndex((i) => (i - 1 + courts.length) % courts.length);

  function handleReservation(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setReservationSent(true);
    event.currentTarget.reset();
  }

  function handleSchool(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSchoolSent(true);
    event.currentTarget.reset();
  }

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Ir al inicio">
          <span className="brand-mark">
            <Image
              src="/images/logo.webp"
              alt="Logo de la empresa"
              width={45}
              height={45}
              style={{ objectFit: "contain" }}
            />
          </span>
          <span className="brand-copy">
            <strong>LO+ FUTBOL</strong>
            <small>DEPORTE · COMUNIDAD · PASIÓN</small>
          </span>
        </a>
        <nav className={menuOpen ? "main-nav open" : "main-nav"}>
          {navItems.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
          <a
            className="nav-cta"
            href="#alquileres"
            onClick={() => setMenuOpen(false)}
          >
            Reservar cancha <ArrowUpRight size={15} />
          </a>
        </nav>
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menú"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-content container">
          <div className="eyebrow">
            <span /> TU LUGAR PARA VIVIR EL DEPORTE
          </div>
          <h1>
            DONDE EL FÚTBOL
            <br />
            <em>SE VIVE</em> DE VERDAD.
          </h1>
          <p className="hero-lead">
            Torneos, encuentros y formación deportiva. Un espacio para competir,
            aprender y disfrutar en equipo.
          </p>
          <div className="hero-actions">
            <a className="button button-green" href="#torneos">
              Conocé los torneos <ArrowRight size={17} />
            </a>
            <a className="button button-outline" href="#alquileres">
              Alquilá una cancha
            </a>
          </div>
          <div className="hero-footnote">
            <span className="pulse" /> UN PREDIO · MUCHAS FORMAS DE JUGAR
          </div>
        </div>
        <a className="scroll-cue" href="#presentacion">
          <span>DESCUBRÍ EL PREDIO</span>
          <ArrowDown size={16} />
        </a>
        <div className="hero-index">
          <strong>01</strong>
          <span> / 05</span>
        </div>
      </section>

      <section className="intro-section section-pad" id="presentacion">
        <div className="container intro-grid">
          <div>
            <div className="eyebrow dark">
              <span /> MUCHO MÁS QUE UNA CANCHA
            </div>
            <h2>
              UN PUNTO DE ENCUENTRO
              <br />
              PARA <em>AMANTES DEL DEPORTE.</em>
            </h2>
          </div>
          <div className="intro-copy">
            <p>
              Somos un espacio deportivo pensado para que cada persona encuentre
              su lugar: desde quienes disfrutan de competir hasta quienes dan
              sus primeros pasos en el deporte.
            </p>
            <p>
              Contamos con propuestas para equipos, grupos de amigos, familias y
              jóvenes deportistas. Queremos que cada visita se convierta en una
              buena experiencia.
            </p>
            <a className="text-link" href="#contacto">
              Conocé más sobre nosotros <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <div className="container feature-strip">
          <div className="feature-item">
            <Trophy />
            <div>
              <strong>TORNEOS</strong>
              <span>Competencias durante el año</span>
            </div>
          </div>
          <div className="feature-item">
            <Goal />
            <div>
              <strong>ALQUILERES</strong>
              <span>Espacios para distintas disciplinas</span>
            </div>
          </div>
          <div className="feature-item">
            <GraduationCap />
            <div>
              <strong>FORMACIÓN</strong>
              <span>Escuela de fútbol juvenil</span>
            </div>
          </div>
          <div className="feature-item">
            <Users />
            <div>
              <strong>COMUNIDAD</strong>
              <span>Un lugar para compartir</span>
            </div>
          </div>
        </div>
      </section>

      <section className="tournaments-section section-pad" id="torneos">
        <div className="container">
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                <span /> COMPETÍ · SUPERATE · DISFRUTÁ
              </div>
              <h2>
                EL PRÓXIMO
                <br />
                <em>CAMPEÓN</em> PODÉS SER VOS.
              </h2>
            </div>
            <p>
              Viví la emoción de cada fecha. Conocé nuestras competencias y
              encontrá el torneo ideal para tu equipo.
            </p>
          </div>
          <div
            className="tournament-tabs"
            role="tablist"
            aria-label="Seleccionar torneo"
          >
            {tournaments.map((t, i) => (
              <button
                key={t.title}
                className={
                  activeTournament === i
                    ? "tournament-tab active"
                    : "tournament-tab"
                }
                onClick={() => setActiveTournament(i)}
                role="tab"
                aria-selected={activeTournament === i}
              >
                <span>0{i + 1}</span>
                {t.title}
                <ArrowUpRight size={16} />
              </button>
            ))}
          </div>
          <div className="tournament-feature">
            <div className="tournament-photo">
              <div className="photo-label">
                <Trophy size={16} /> PASIÓN POR COMPETIR
              </div>
            </div>
            <div className="tournament-info">
              <div className="eyebrow">
                <span />
                {tournaments[activeTournament].tag}
              </div>
              <h3>{tournaments[activeTournament].title}</h3>
              <p>{tournaments[activeTournament].description}</p>
              <ul>
                {tournaments[activeTournament].details.map((d) => (
                  <li key={d}>
                    <CheckCircle2 size={16} />
                    {d}
                  </li>
                ))}
              </ul>
              <div className="tournament-bottom">
                <span className="status-dot" />
                <span>{tournaments[activeTournament].status}</span>
                <a href="#contacto">
                  Consultar inscripción <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </div>
          <div className="tournament-note">
            <ShieldCheck size={18} />
            <span>
              Las fechas, categorías, reglamentos y condiciones de cada torneo
              se actualizarán con la información oficial del predio.
            </span>
          </div>
        </div>
      </section>

      <section className="rentals-section section-pad" id="alquileres">
        <div className="container">
          <div className="section-heading">
            <div>
              <div className="eyebrow dark">
                <span /> TU PRÓXIMO PARTIDO EMPIEZA ACÁ
              </div>
              <h2>
                ENCONTRÁ TU
                <br />
                <em>ESPACIO DE JUEGO.</em>
              </h2>
            </div>
            <p>
              Elegí la disciplina, conocé nuestras instalaciones y envianos tu
              solicitud. Nos comunicaremos para confirmar disponibilidad.
            </p>
          </div>
          <div className="court-carousel">
            <div
              className="court-image"
              style={{ backgroundImage: `url("${currentCourt.image}")` }}
            >
              <div className="court-counter">
                0{courtIndex + 1} <span>/ 0{courts.length}</span>
              </div>
              <div className="carousel-controls">
                <button onClick={prevCourt} aria-label="Cancha anterior">
                  <ChevronLeft />
                </button>
                <button onClick={nextCourt} aria-label="Cancha siguiente">
                  <ChevronRight />
                </button>
              </div>
            </div>
            <div className="court-details">
              <div className="eyebrow dark">
                <span /> ALQUILER DE INSTALACIONES
              </div>
              <div className="court-sport">{currentCourt.sport}</div>
              <h3>{currentCourt.name}</h3>
              <p>{currentCourt.detail}</p>
              <div className="court-meta">
                <span>
                  <MapPin size={15} />
                  {currentCourt.size}
                </span>
                <span>
                  <CalendarDays size={15} />
                  Días de semana
                </span>
              </div>
              <div className="court-dots">
                {courts.map((c, i) => (
                  <button
                    key={c.name}
                    aria-label={`Ver ${c.name}`}
                    className={i === courtIndex ? "dot active" : "dot"}
                    onClick={() => setCourtIndex(i)}
                  />
                ))}
              </div>
              <a href="#form-reserva" className="button button-dark">
                Solicitar reserva <ArrowRight size={17} />
              </a>
            </div>
          </div>
          <div className="sport-cards">
            <div>
              <Dribbble />
              <strong>FUTSAL</strong>
              <span>Partidos y encuentros recreativos.</span>
            </div>
            <div>
              <Volleyball />
              <strong>VÓLEY</strong>
              <span>Entrenamientos y partidos.</span>
            </div>
            <div>
              <Goal />
              <strong>HOCKEY</strong>
              <span>Espacio para entrenar y jugar.</span>
            </div>
          </div>
          <div className="booking-area" id="form-reserva">
            <div className="booking-copy">
              <div className="eyebrow">
                <span /> RESERVÁ TU TURNO
              </div>
              <h3>
                ARMÁ EL PARTIDO.
                <br />
                <em>DEL RESTO NOS OCUPAMOS.</em>
              </h3>
              <p>
                Completá el formulario con tus datos y el horario que preferís.
                Tu solicitud quedará pendiente hasta que el equipo del predio
                confirme la disponibilidad.
              </p>
              <div className="booking-promise">
                <Clock3 size={18} />
                <span>
                  La reserva se confirma luego de la respuesta del predio.
                </span>
              </div>
            </div>
            <form className="booking-form" onSubmit={handleReservation}>
              <div className="form-title">
                <span>01 / 02</span>
                <strong>DATOS DE LA RESERVA</strong>
              </div>
              <div className="form-grid">
                <label>
                  Nombre y apellido
                  <input required name="name" placeholder="Tu nombre" />
                </label>
                <label>
                  WhatsApp
                  <input
                    required
                    name="phone"
                    type="tel"
                    placeholder="Ej. 11 1234 5678"
                  />
                </label>
                <label>
                  Disciplina
                  <select required name="sport" defaultValue="">
                    <option value="" disabled>
                      Seleccionar
                    </option>
                    <option>Futsal</option>
                    <option>Vóley</option>
                    <option>Hockey</option>
                  </select>
                </label>
                <label>
                  Fecha solicitada
                  <input
                    required
                    name="date"
                    type="date"
                    min={new Date().toISOString().split("T")[0]}
                  />
                </label>
                <label className="full-field">
                  Horario preferido
                  <select required name="time" defaultValue="">
                    <option value="" disabled>
                      Seleccionar horario
                    </option>
                    <option>Mañana</option>
                    <option>Mediodía</option>
                    <option>Tarde</option>
                    <option>Noche</option>
                    <option>A coordinar</option>
                  </select>
                </label>
                <label className="full-field">
                  Mensaje adicional
                  <textarea
                    name="message"
                    rows={3}
                    placeholder="Contanos cuántas personas son o cualquier detalle importante."
                  />
                </label>
              </div>
              <button className="button button-green form-submit" type="submit">
                Enviar solicitud <Send size={16} />
              </button>
              {reservationSent && (
                <p className="form-success">
                  <CheckCircle2 size={17} /> Solicitud registrada en esta
                  demostración. Para recibirla realmente hay que conectar un
                  servicio de envío.
                </p>
              )}
              <small className="form-disclaimer">
                Al enviar, aceptás que el predio se comunique para responder tu
                consulta.
              </small>
            </form>
          </div>
        </div>
      </section>

      <section className="school-section section-pad" id="escuelita">
        <div className="school-photo" />
        <div className="container school-content">
          <div className="school-card">
            <div className="eyebrow">
              <span /> CRECER JUGANDO
            </div>
            <h2>
              LOS PRIMEROS
              <br />
              PASOS DE UNA
              <br />
              <em>GRAN PASIÓN.</em>
            </h2>
            <p>
              Un espacio para que chicos y chicas aprendan, se diviertan y
              desarrollen sus habilidades a través del fútbol.
            </p>
            <div className="school-points">
              <span>
                <CheckCircle2 /> Aprendizaje y compañerismo
              </span>
              <span>
                <CheckCircle2 /> Desarrollo de habilidades
              </span>
              <span>
                <CheckCircle2 /> Actividad física y diversión
              </span>
            </div>
            <a className="button button-green" href="#inscripcion">
              Consultar por inscripción <ArrowRight size={17} />
            </a>
          </div>
          <div className="school-caption">
            <GraduationCap size={19} /> ESCUELA FORMATIVA · FÚTBOL JUVENIL
          </div>
        </div>
      </section>

      <section className="enroll-section section-pad" id="inscripcion">
        <div className="container enroll-grid">
          <div>
            <div className="eyebrow dark">
              <span /> SUMATE A LA ESCUELITA
            </div>
            <h2>
              TODO COMIENZA
              <br />
              CON <em>UN PRIMER PASE.</em>
            </h2>
            <p>
              ¿Querés que tu hijo o hija forme parte de nuestra escuela? Dejanos
              tus datos y nos pondremos en contacto para contarte sobre edades,
              categorías, horarios y vacantes.
            </p>
            <div className="enroll-highlight">
              <Sparkles />
              <span>
                Una experiencia deportiva para aprender, compartir y crecer.
              </span>
            </div>
          </div>
          <form className="enroll-form" onSubmit={handleSchool}>
            <div className="form-title">
              <span>INSCRIPCIONES</span>
              <strong>CONSULTA PARA FAMILIAS</strong>
            </div>
            <label>
              Nombre del padre, madre o tutor
              <input required name="guardian" placeholder="Nombre y apellido" />
            </label>
            <div className="form-grid">
              <label>
                Nombre del niño/a
                <input required name="child" placeholder="Nombre" />
              </label>
              <label>
                Edad
                <input
                  required
                  name="age"
                  type="number"
                  min="3"
                  max="18"
                  placeholder="Edad"
                />
              </label>
            </div>
            <label>
              WhatsApp de contacto
              <input
                required
                name="phone"
                type="tel"
                placeholder="Código de área + número"
              />
            </label>
            <label>
              Consulta
              <textarea
                name="message"
                rows={3}
                placeholder="Contanos qué necesitás saber."
              />
            </label>
            <button className="button button-dark form-submit" type="submit">
              Enviar consulta <ArrowRight size={17} />
            </button>
            {schoolSent && (
              <p className="form-success dark-success">
                <CheckCircle2 size={17} /> Consulta registrada en esta
                demostración. Falta conectar el envío real.
              </p>
            )}
            <small className="form-disclaimer">
              Los datos serán utilizados únicamente para responder la consulta.
            </small>
          </form>
        </div>
      </section>

      <section className="contact-section section-pad" id="contacto">
        <div className="container">
          <div className="contact-top">
            <div>
              <div className="eyebrow">
                <span /> ESTAMOS PARA AYUDARTE
              </div>
              <h2>
                HABLEMOS DE
                <br />
                <em>LO QUE TE MUEVE.</em>
              </h2>
            </div>
            <p>
              ¿Tenés alguna consulta sobre torneos, alquileres o la escuela?
              Elegí el canal que te resulte más cómodo y ponete en contacto con
              nosotros.
            </p>
          </div>
          <div className="contact-cards">
            <a
              className="contact-card"
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-label">SEGUINOS EN</span>
              <span className="contact-card-main">
                <span className="contact-icon">
                  <Instagram />
                </span>
                <strong>Instagram</strong>
              </span>
              <span className="contact-arrow">
                <ArrowUpRight />
              </span>
            </a>
            <a
              className="contact-card"
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-label">ENCONTRANOS EN</span>
              <span className="contact-card-main">
                <span className="contact-icon">
                  <Facebook />
                </span>
                <strong>Facebook</strong>
              </span>
              <span className="contact-arrow">
                <ArrowUpRight />
              </span>
            </a>
            <a
              className="contact-card"
              href="https://wa.me/5490000000000"
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-label">CONSULTAS GENERALES</span>
              <span className="contact-card-main">
                <span className="contact-icon">
                  <MessageCircle />
                </span>
                <strong>WhatsApp</strong>
              </span>
              <span className="contact-arrow">
                <ArrowUpRight />
              </span>
            </a>
          </div>
          <div className="contact-bottom">
            <div>
              <MapPin />
              <span>
                <strong>VISITANOS</strong>
                <small>Dirección del predio · Ciudad, Provincia</small>
              </span>
            </div>
            <div>
              <Clock3 />
              <span>
                <strong>HORARIOS DE ATENCIÓN</strong>
                <small>Consultar días y horarios disponibles</small>
              </span>
            </div>
            <a href="https://maps.google.com/" target="_blank" rel="noreferrer">
              Cómo llegar <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-main">
          <a className="brand footer-brand" href="#inicio">
            <span className="brand-mark">
              <Image
                src="/images/logo.webp"
                alt="Logo de Lo+ Fútbol"
                width={40}
                height={40}
                style={{ objectFit: "contain" }}
              />
            </span>
            <span className="brand-copy">
              <strong>Lo+ Futbol</strong>
              <small>DEPORTE · COMUNIDAD · PASIÓN</small>
            </span>
          </a>
          <p>Un lugar para jugar, competir y crecer.</p>
          <a href="#inicio" className="back-top">
            VOLVER ARRIBA <ArrowUpRight size={15} />
          </a>
        </div>
        <div className="container footer-legal">
          <span>
            © {new Date().getFullYear()} Lo+ Futbol. Todos los derechos
            reservados.
          </span>
          <span>Diseño y desarrollo web</span>
        </div>
      </footer>
    </main>
  );
}
