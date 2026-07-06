/* Doctor Landing Page — full template app.
   Combined from the Mas Pacientes "Medical Website" UI kit so this template
   is a 1:1 copy of that landing page. Mounted by DoctorLanding.dc.html via
   <x-import>. React/Babel are provided by the DC runtime; the design-system
   bundle (window.MasPacientesDesignSystem_727152) + Lucide load in the DC head.
   Asset paths use ../../assets — identical depth to the original kit. */

/* ───────── kit-lib.jsx ───────── */
/* Mas Pacientes UI kit · shared helpers
   Icon = thin wrapper over Lucide (loaded from CDN in index.html).
   Documented icon set for the brand: Lucide (1.75 stroke). */
const { useEffect, useRef } = React;

function Icon({ name, size = 20, color = "currentColor", strokeWidth = 1.75, style = {} }) {
  const ref = useRef(null);
  useEffect(() => {
    if (window.lucide && ref.current) {
      ref.current.innerHTML = "";
      const i = document.createElement("i");
      i.setAttribute("data-lucide", name);
      ref.current.appendChild(i);
      window.lucide.createIcons({
        attrs: { width: size, height: size, stroke: color, "stroke-width": strokeWidth },
        nameAttr: "data-lucide",
      });
    }
  }, [name, size, color, strokeWidth]);
  return <span ref={ref} style={{ display: "inline-flex", lineHeight: 0, ...style }} />;
}

/* WhatsApp brand glyph (not in Lucide) */
function WhatsApp({ size = 20, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.8 14.13c-.24.68-1.42 1.32-1.95 1.36-.5.05-1.13.21-3.66-.79-3.07-1.21-5.04-4.34-5.19-4.54-.15-.2-1.24-1.65-1.24-3.15 0-1.5.79-2.24 1.07-2.54.27-.3.59-.37.79-.37.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.59.83 2.03.9 2.18.07.15.12.32.02.52-.1.2-.15.32-.29.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.6.17.3.76 1.25 1.63 2.02 1.12 1 2.07 1.31 2.36 1.46.3.15.47.13.64-.08.17-.2.74-.86.94-1.16.2-.3.39-.25.66-.15.27.1 1.71.81 2 .96.3.15.5.22.57.34.07.13.07.73-.17 1.41Z"/>
    </svg>
  );
}

window.Icon = Icon;
window.WhatsApp = WhatsApp;

const BOOKING_URL = "https://api.maspacientes.io/widget/booking/p4e1wyraEMxG3OQ4Qc9S";

/* ───────── Header.jsx ───────── */
/* Header — sticky nav with logo, links, Agendar cita CTA */
function Header({ onBook }) {
  const { Button } = window.MasPacientesDesignSystem_727152;
  const links = [
    ["Sobre mí", "sobre-mi"],
    ["Procedimientos", "servicios"],
    ["Enfoque", "enfoque"],
    ["Testimonios", "testimonios"],
    ["Consultorio", "consultorios"],
  ];
  const go = (id) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.offsetTop - 70, behavior: "smooth" });
  };
  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 40,
      background: "rgba(247,248,247,0.82)", backdropFilter: "var(--blur-glass)",
      borderBottom: "1px solid var(--border)",
    }}>
      <div style={{
        maxWidth: "var(--container)", margin: "0 auto", padding: "12px var(--gutter)",
        display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px",
      }}>
        <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
          <img src="assets/img/logo-drcarlos.png" alt="Logo" style={{ height: "40px", width: "auto" }} />
          <span style={{ fontFamily: "var(--font-display)", fontSize: "18px", color: "var(--navy-900)", letterSpacing: "-.01em" }}>
            Dr. Lorenzana Rosete
          </span>
        </a>
        <nav style={{ display: "flex", alignItems: "center", gap: "28px" }} className="kit-nav">
          {links.map(([label, id]) => (
            <a key={id} href={"#" + id} onClick={(e) => { e.preventDefault(); go(id); }}
              style={{ fontFamily: "var(--font-sans)", fontSize: "var(--fs-sm)", fontWeight: 500, color: "var(--text-secondary)", textDecoration: "none" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-accent)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-secondary)")}>
              {label}
            </a>
          ))}
        </nav>
        <Button size="sm" as="a" href={BOOKING_URL} target="_blank">Agendar cita</Button>
      </div>
    </header>
  );
}
window.Header = Header;

/* ───────── Hero.jsx ───────── */
/* Hero — navy editorial hero with portrait + floating social proof */
function Hero({ onBook }) {
  const { Button, Stars } = window.MasPacientesDesignSystem_727152;
  const goAbout = () => {
    const el = document.getElementById("sobre-mi");
    if (el) window.scrollTo({ top: el.offsetTop - 70, behavior: "smooth" });
  };
  return (
    <section id="top" style={{ background: "var(--navy-900)", color: "#fff", position: "relative", overflow: "hidden", padding: "clamp(4rem,2.5rem+5vw,7rem) 0" }}>
      {/* full-bleed background photo */}
      <div style={{ position: "absolute", inset: 0 }}>
        <img src="assets/img/consultorio-horizontal.jpg" alt="" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(0.25)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(13,27,42,0.86) 0%, rgba(13,27,42,0.80) 38%, rgba(13,27,42,0.94) 100%)" }} />
      </div>
      {/* cyan glow */}
      <div style={{ position: "absolute", top: "-180px", left: "50%", transform: "translateX(-50%)", width: "640px", height: "560px",
        background: "radial-gradient(circle, rgba(95,183,206,0.20), transparent 65%)", pointerEvents: "none" }} />

      <div style={{
        position: "relative", maxWidth: "860px", margin: "0 auto", width: "100%",
        padding: "clamp(2rem,1rem+3vw,4rem) var(--gutter)", paddingTop: "5vh", paddingBottom: "5vh",
        display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center",
      }}>
        {/* eyebrow banner */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: "10px",
          padding: "9px 22px", borderRadius: "var(--radius-pill)",
          border: "1px solid rgba(255,255,255,0.18)", background: "rgba(255,255,255,0.05)",
          fontFamily: "var(--font-label)", fontSize: "12px", fontWeight: 600,
          letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(255,255,255,0.92)", marginBottom: "2vh",
        }}>
          <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--cyan-400)", flex: "none" }} />
          Ginecología · Obstetricia · Cirugía endoscópica
        </div>

        <div aria-hidden="true" style={{ height: "calc(clamp(24px,1rem+3vw,56px) + 104px)", flex: "none" }} />

        {/* portrait */}
        <div style={{
          width: "190px", height: "190px", borderRadius: "var(--radius-pill)", overflow: "hidden",
          border: "4px solid rgba(255,255,255,0.92)", boxShadow: "var(--shadow-lg)",
        }}>
          <img src="assets/img/dr-lorenzana-vertical.jpg" alt="Dr. Juan Luis Lorenzana Rosete" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }} />
        </div>

        <div aria-hidden="true" style={{ height: "16px", flex: "none" }} />

        {/* rating */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Stars value={5} size={20} />
          <p style={{ fontWeight: 700, fontSize: "var(--fs-body)", color: "#fff", margin: "16px 0 0" }}>
            Pacientes verificados en Google y Doctoralia
          </p>
        </div>

        <div aria-hidden="true" style={{ height: "20px", flex: "none" }} />

        {/* social proof glyphs */}
        <div style={{ display: "flex", alignItems: "center", gap: "22px" }}>
          <img src="assets/img/google-white.png" alt="Google" style={{ height: "19px", width: "auto" }} />
          <Icon name="facebook" size={19} color="#fff" />
          <img src="assets/img/doctoralia-white.png" alt="Doctoralia" style={{ height: "18px", width: "auto" }} />
        </div>

        <div aria-hidden="true" style={{ height: "52px", flex: "none" }} />

        {/* headline */}
        <h1 style={{
          fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: "clamp(2.3rem,1.4rem+3.4vw,4rem)",
          letterSpacing: "-.02em", lineHeight: 1.08, color: "#fff", margin: 0, maxWidth: "22ch",
        }}>
          Ginecólogo y obstetra{" "}
          <span style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontWeight: 400, color: "var(--cyan-400)" }}>
            en Edo. de México
          </span>
        </h1>

        <div aria-hidden="true" style={{ height: "30px", flex: "none" }} />

        <p style={{ fontSize: "var(--fs-lead)", lineHeight: 1.65, color: "var(--text-on-dark)", maxWidth: "52ch", margin: 0 }}>
          Dr. Juan Luis Lorenzana Rosete. Atención cercana y explicación detallada,
          especialista en cirugía endoscópica ginecológica: laparoscopia e histeroscopia.
        </p>

        <div aria-hidden="true" style={{ height: "46px", flex: "none" }} />

        {/* CTAs */}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px" }}>
          <Button size="lg" as="a" href={BOOKING_URL} target="_blank">Agenda tu consulta</Button>
          <Button size="lg" variant="onDark" icon={<Icon name="arrow-down" size={18} />} onClick={goAbout}>Conóceme</Button>
          <Button size="lg" variant="onDark" icon={<WhatsApp size={18} />} as="a"
            href="https://wa.me/525528394494" target="_blank">WhatsApp</Button>
        </div>

        <div aria-hidden="true" style={{ height: "50px", flex: "none" }} />

        {/* credential strip */}
        <div style={{ width: "100%", maxWidth: "720px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: "10px 18px", fontFamily: "var(--font-mono)", fontSize: "var(--fs-xs)", color: "var(--text-on-dark-dim)" }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
              <Icon name="shield-check" size={15} color="var(--cyan-400)" /> Ginecología y Obstetricia
            </span>
            <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "var(--text-on-dark-dim)" }} />
            <span>Star Médica Tlalnepantla</span>
            <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "var(--text-on-dark-dim)" }} />
            <span>Consultorio 1010</span>
          </div>
        </div>
      </div>
    </section>
  );
}
window.Hero = Hero;

/* ───────── Services.jsx ───────── */
/* Services — grid of procedure cards */
function Services() {
  const { ServiceCard, SectionLabel } = window.MasPacientesDesignSystem_727152;
  const items = [
    ["Laparoscopia", "Histerectomía Laparoscópica", "Extirpación del útero por mínima invasión: menos dolor, cicatrices pequeñas y recuperación más rápida."],
    ["Mioma", "Miomectomía", "Extracción de miomas conservando el útero, por vía laparoscópica o abierta según cada caso."],
    ["Piso pélvico", "Corrección del Piso Pélvico", "Reparación de prolapso e incontinencia para devolver soporte y calidad de vida."],
    ["Vía vaginal", "Histerectomía Vaginal", "Técnica sin incisiones abdominales, con recuperación cómoda y discreta."],
    ["Obstetricia", "Parto y Cesárea", "Acompañamiento de tu embarazo y atención del nacimiento con seguridad para ti y tu bebé."],
    ["Reconstructiva", "Colpoperineoplastia", "Reconstrucción del periné y la pared vaginal tras el parto o por cambios funcionales."],
    ["Histeroscopia", "Histeroscopia Diagnóstica", "Revisión directa de la cavidad uterina para estudiar sangrados, pólipos y miomas."],
    ["Tumores", "Cirugía de Tumoración Ovárica", "Laparoscopia o laparotomía exploradora para diagnóstico y tratamiento de tumores de ovario."],
  ];
  return (
    <section id="servicios" style={{ background: "var(--bg-page)", padding: "var(--section-pad-y) var(--gutter)" }}>
      <div style={{ maxWidth: "var(--container)", margin: "0 auto" }}>
        <div style={{ maxWidth: "640px", marginBottom: "var(--section-gap)" }}>
          <SectionLabel style={{ marginBottom: "18px" }}>Servicios</SectionLabel>
          <h2 style={{ fontSize: "var(--fs-h1)", fontWeight: 600, letterSpacing: "-.01em", margin: "0 0 14px" }}>
            Procedimientos de alta especialidad.
          </h2>
          <p style={{ fontSize: "var(--fs-lead)", color: "var(--text-secondary)", margin: 0 }}>
            Cirugía endoscópica y obstetricia realizadas en hospital de tercer nivel: Star Médica Tlalnepantla.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px" }} className="svc-grid">
          {items.map(([tag, title, desc], i) => (
            <ServiceCard key={i} tag={tag} title={title} description={desc}
              index={String(i + 1).padStart(2, "0") + " / " + String(items.length).padStart(2, "0")} />
          ))}
        </div>
      </div>
    </section>
  );
}
window.Services = Services;

/* ───────── About.jsx ───────── */
/* About — Sobre mí: portrait + narrative + credentials */
function About() {
  const { SectionLabel, CredentialItem, Button } = window.MasPacientesDesignSystem_727152;
  return (
    <section id="sobre-mi" style={{ background: "var(--bg-section)", padding: "var(--section-pad-y) var(--gutter)" }}>
      <div style={{
        maxWidth: "var(--container)", margin: "0 auto",
        display: "grid", gridTemplateColumns: "0.85fr 1.15fr", gap: "clamp(2rem,1rem+4vw,4.5rem)", alignItems: "center",
      }} className="about-grid">
        <div style={{ borderRadius: "var(--radius-xl)", overflow: "hidden", boxShadow: "var(--shadow-md)", aspectRatio: "4/5", marginRight: "clamp(32px,2rem+3vw,72px)" }}>
          <img src="assets/img/dr-lorenzana-about.jpg" alt="Dr. Juan Luis Lorenzana Rosete" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "60% center" }} />
        </div>
        <div style={{ paddingLeft: "4vh" }}>
          <SectionLabel style={{ marginBottom: "18px" }}>Sobre mí</SectionLabel>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 400, fontSize: "var(--fs-h1)", letterSpacing: "-.02em", margin: "0 0 18px", maxWidth: "20ch" }}>
            Un ginecólogo que explica antes de operar.
          </h2>
          <p style={{ fontSize: "var(--fs-body)", lineHeight: 1.65, color: "var(--text-secondary)", margin: "0 0 14px", maxWidth: "56ch" }}>
            Soy el <strong style={{ color: "var(--text-primary)" }}>Dr. Juan Luis Lorenzana Rosete</strong>, ginecólogo
            y obstetra especialista en cirugía endoscópica: laparoscopia e histeroscopia. Mi compromiso es simple:
            operar sólo cuando es estrictamente necesario.
          </p>
          <p style={{ fontSize: "var(--fs-body)", lineHeight: 1.65, color: "var(--text-secondary)", margin: "0 0 28px", maxWidth: "56ch" }}>
            Durante la consulta te explico con claridad lo que está sucediendo en tu cuerpo, y el acompañamiento
            no termina al salir del consultorio: mantengo contacto directo por WhatsApp.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "20px", marginBottom: "28px" }} className="cred-grid">
            <CredentialItem label="Especialidad" title="Ginecología y Obstetricia" subtitle="Cirugía endoscópica" />
            <CredentialItem label="Sede" title="Star Médica Tlalnepantla" subtitle="Consultorio 1010" />
            <CredentialItem label="Enfoque" title="Mínima invasión" subtitle="Laparoscopia e histeroscopia" />
          </div>
          <Button variant="secondary" as="a" href={BOOKING_URL} target="_blank">Reservar una consulta</Button>
        </div>
      </div>
    </section>
  );
}
window.About = About;

/* ───────── Approach.jsx ───────── */
/* Approach — Cómo trabajo: three principles, navy band */
function Approach() {
  const { SectionLabel } = window.MasPacientesDesignSystem_727152;
  const steps = [
    ["01", "Escucha activa", "Entender tu historia y tus síntomas antes de cualquier diagnóstico."],
    ["02", "Explicación clara", "Te muestro con claridad qué sucede en tu cuerpo y tus opciones."],
    ["03", "Mínima invasión", "Cirugía endoscópica siempre que sea posible, sólo cuando es necesaria."],
  ];
  return (
    <section id="enfoque" style={{ background: "var(--navy-900)", color: "#fff", padding: "var(--section-pad-y) var(--gutter)" }}>
      <div style={{ maxWidth: "var(--container)", margin: "0 auto" }}>
        <div style={{ maxWidth: "640px", marginBottom: "var(--section-gap)" }}>
          <SectionLabel tone="onDark" style={{ marginBottom: "18px" }}>Cómo trabajo</SectionLabel>
          <h2 style={{ color: "#fff", fontSize: "var(--fs-h1)", fontWeight: 600, letterSpacing: "-.01em", margin: "0 0 14px" }}>
            Tres principios. Una sola medicina.
          </h2>
          <p style={{ fontSize: "var(--fs-lead)", color: "var(--text-on-dark)", margin: 0 }}>
            Cada consulta y cada procedimiento está diseñado alrededor de lo mismo: que entiendas tu
            cuerpo y tomes decisiones informadas.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "20px" }} className="approach-grid">
          {steps.map(([n, title, desc]) => (
            <div key={n} style={{
              background: "rgba(255,255,255,0.04)", border: "1px solid var(--border-on-dark)",
              borderRadius: "var(--radius-lg)", padding: "28px 26px",
            }}>
              <div style={{ fontFamily: "var(--font-display)", fontSize: "44px", lineHeight: 1, color: "var(--cyan-400)", marginBottom: "16px" }}>{n}</div>
              <h3 style={{ color: "#fff", fontSize: "var(--fs-h3)", fontWeight: 600, margin: "0 0 8px" }}>{title}</h3>
              <p style={{ fontSize: "var(--fs-sm)", lineHeight: 1.6, color: "var(--text-on-dark-dim)", margin: 0 }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
window.Approach = Approach;

/* ───────── Testimonials.jsx ───────── */
/* Testimonials — two media testimonials + review cards */
function Testimonials() {
  const { SectionLabel, ReviewCard } = window.MasPacientesDesignSystem_727152;
  return (
    <section id="testimonios" style={{ background: "var(--bg-page)", padding: "var(--section-pad-y) var(--gutter)" }}>
      <div style={{ maxWidth: "var(--container)", margin: "0 auto" }}>
        <div style={{ maxWidth: "640px", marginBottom: "var(--section-gap)" }}>
          <SectionLabel style={{ marginBottom: "18px" }}>Voces reales</SectionLabel>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 400, fontSize: "var(--fs-h1)", letterSpacing: "-.02em", margin: "0 0 14px" }}>
            Historias de pacientes que confiaron.
          </h2>
          <p style={{ fontSize: "var(--fs-lead)", color: "var(--text-secondary)", margin: 0 }}>
            Testimonios en primera persona de pacientes verificados en Google y Doctoralia.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }} className="test-grid">
          <ReviewCard quote="Un médico con profesionalismo, atento y comprometido. Me explicó todo con detalle." author="Paciente verificado" meta="Ginecología" source="Doctoralia" />
          <ReviewCard quote="Excelente atención y explicación detallada. Las instalaciones y el trato fueron muy buenos." author="Paciente verificado" meta="Cirugía" source="Doctoralia" />
        </div>
      </div>
    </section>
  );
}
window.Testimonials = Testimonials;

/* ───────── Locations.jsx ───────── */
/* Locations — two consultorios */
function Locations() {
  const { SectionLabel, Tag, Button } = window.MasPacientesDesignSystem_727152;
  const MAPS_URL = "https://maps.app.goo.gl/3TvT9kwNq3Z6h1nw5";
  return (
    <section id="consultorios" style={{ background: "var(--bg-section)", padding: "var(--section-pad-y) var(--gutter)" }}>
      <div style={{ maxWidth: "var(--container)", margin: "0 auto" }}>
        <div style={{ maxWidth: "640px", marginBottom: "var(--section-gap)" }}>
          <SectionLabel style={{ marginBottom: "18px" }}>Consultorio</SectionLabel>
          <h2 style={{ fontSize: "var(--fs-h1)", fontWeight: 600, letterSpacing: "-.01em", margin: "0 0 14px" }}>
            Una dirección. Estado de México.
          </h2>
          <p style={{ fontSize: "var(--fs-lead)", color: "var(--text-secondary)", margin: 0 }}>
            Consulta y cirugía en Hospital Star Médica Tlalnepantla.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1.05fr 0.95fr", background: "#fff", border: "var(--border-card)", borderRadius: "var(--radius-lg)", overflow: "hidden", boxShadow: "var(--shadow-sm)" }} className="loc-grid">
          <div style={{ position: "relative", minHeight: "320px" }}>
            <img src="assets/img/consultorio-horizontal.jpg" alt="Consultorio Star Médica Tlalnepantla" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <span style={{ position: "absolute", left: "16px", top: "16px" }}><Tag tone="solid">Star Médica Tlalnepantla</Tag></span>
          </div>
          <div style={{ padding: "clamp(24px,1.5rem+2vw,44px)", paddingLeft: "4vh", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <span style={{ fontFamily: "var(--font-label)", fontSize: "11px", fontWeight: 600, letterSpacing: ".12em", textTransform: "uppercase", color: "var(--text-accent)" }}>Consultorio principal</span>
            <h3 style={{ fontSize: "var(--fs-h2)", fontWeight: 600, margin: "8px 0 18px" }}>Star Médica Tlalnepantla</h3>
            <p style={{ display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "var(--fs-body)", color: "var(--text-secondary)", margin: "0 0 12px" }}>
              <Icon name="map-pin" size={18} color="var(--text-accent)" /> Av. Sor Juana Inés de la Cruz 280, Piso 10, Cons. 1010, Fracc. Industrial San Lorenzo, 54033 Tlalnepantla, Edo. Méx.
            </p>
            <p style={{ display: "flex", gap: "10px", alignItems: "center", fontFamily: "var(--font-mono)", fontSize: "var(--fs-body)", color: "var(--text-secondary)", margin: "0 0 8px" }}>
              <Icon name="phone" size={16} color="var(--text-accent)" /> +52 55 2839 4494
            </p>
            <p style={{ display: "flex", gap: "10px", alignItems: "center", fontSize: "var(--fs-body)", color: "var(--text-secondary)", margin: "0 0 24px" }}>
              <Icon name="clock" size={16} color="var(--text-accent)" /> Lun–Vie 16:00–20:00 · Sáb 10:00–14:00
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              <Button size="sm" variant="secondary" icon={<Icon name="map" size={15} />} as="a" href={MAPS_URL} target="_blank">Ver en Maps</Button>
              <Button size="sm" as="a" href={BOOKING_URL} target="_blank">Agendar aquí</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
window.Locations = Locations;

/* ───────── Booking.jsx ───────── */
/* Booking — live-ish calendar + slot picker + confirm. Interactive. */
const { useState } = React;

function Booking({ bookingRef }) {
  const { SectionLabel, Button, Input, Stars } = window.MasPacientesDesignSystem_727152;
  const [day, setDay] = useState(null);
  const [slot, setSlot] = useState(null);
  const [done, setDone] = useState(false);

  // April-style month grid, starts on a Monday
  const dows = ["L", "M", "M", "J", "V", "S", "D"];
  const days = Array.from({ length: 30 }, (_, i) => i + 1);
  const offset = 1; // first day column
  const disabled = new Set([5, 12, 19, 26]); // domingos
  const slots = ["16:00", "17:00", "18:00", "19:00"];

  const perks = [
    ["clock", "Primera consulta de 1 hora", "Tiempo suficiente para escucharte y explicarte tu caso con detalle."],
    ["tag", "Consulta desde $900", "Precio preferente al reservar tu primera cita en línea."],
    ["message-circle", "Seguimiento por WhatsApp", "Contacto directo con el doctor después de tu consulta."],
    ["bell", "Confirmación inmediata", "Al agendar recibes correo y recordatorio automático."],
  ];

  React.useEffect(() => {
    const id = "mp-form-embed";
    if (document.getElementById(id)) return;
    const s = document.createElement("script");
    s.id = id;
    s.src = "https://api.maspacientes.io/js/form_embed.js";
    s.type = "text/javascript";
    s.async = true;
    document.body.appendChild(s);
  }, []);

  return (
    <section id="agenda" ref={bookingRef} style={{ background: "var(--navy-800)", color: "#fff", padding: "var(--section-pad-y) var(--gutter)" }}>
      <div style={{ maxWidth: "var(--container)", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1.05fr", gap: "clamp(2rem,1rem+4vw,4.5rem)", alignItems: "start" }} className="agenda-grid">
        <div>
          <SectionLabel tone="onDark" style={{ marginBottom: "18px" }}>Agenda tu cita</SectionLabel>
          <h2 style={{ color: "#fff", fontFamily: "var(--font-display)", fontWeight: 400, fontSize: "var(--fs-h1)", letterSpacing: "-.02em", margin: "0 0 16px" }}>
            Reserva en minutos.
          </h2>
          <p style={{ fontSize: "var(--fs-lead)", color: "var(--text-on-dark)", margin: "0 0 28px", maxWidth: "44ch" }}>
            Elige el día y horario que más te convenga. Recibirás confirmación inmediata y mantendremos
            contacto por WhatsApp tras tu consulta.
          </p>
          <div style={{ display: "grid", gap: "16px" }}>
            {perks.map(([icon, t, d]) => (
              <div key={t} style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
                <span style={{ flex: "none", width: "38px", height: "38px", borderRadius: "var(--radius-sm)", background: "rgba(95,183,206,0.14)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon name={icon} size={18} color="var(--cyan-300)" />
                </span>
                <div>
                  <div style={{ fontWeight: 600, fontSize: "var(--fs-sm)", color: "#fff" }}>{t}</div>
                  <div style={{ fontSize: "var(--fs-sm)", color: "var(--text-on-dark-dim)" }}>{d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Booking widget */}
        <div style={{ background: "#fff", borderRadius: "var(--radius-xl)", boxShadow: "var(--shadow-lg)", overflow: "hidden", padding: "10px" }}>
          <iframe
            src="https://api.maspacientes.io/widget/booking/p4e1wyraEMxG3OQ4Qc9S"
            style={{ width: "100%", border: "none", overflow: "hidden", minHeight: "720px", display: "block", borderRadius: "calc(var(--radius-xl) - 10px)" }}
            scrolling="no"
            id="S3dWTCu4AIQSfK6oKPsX_1782714712839"
            title="Agenda tu cita con el Dr. Lorenzana"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
window.Booking = Booking;

/* ───────── Footer.jsx ───────── */
/* Footer */
function Footer() {
  const nav = [["Sobre mí", "sobre-mi"], ["Enfoque", "enfoque"], ["Testimonios", "testimonios"], ["Servicios", "servicios"], ["Consultorios", "consultorios"], ["Agenda cita", "agenda"]];
  const go = (id) => { const el = document.getElementById(id); if (el) window.scrollTo({ top: el.offsetTop - 70, behavior: "smooth" }); };
  return (
    <footer style={{ background: "var(--navy-900)", color: "var(--text-on-dark-dim)", padding: "56px var(--gutter) 30px" }}>
      <div style={{ maxWidth: "var(--container)", margin: "0 auto", display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1fr", gap: "36px" }} className="footer-grid">
        <div>
          <img src="assets/img/logo-drcarlos.png" alt="Logo" style={{ height: "48px", marginBottom: "16px" }} />
          <p style={{ fontSize: "var(--fs-sm)", lineHeight: 1.6, maxWidth: "34ch", margin: "0 0 12px" }}>
            Ginecólogo y obstetra especialista en cirugía endoscópica — laparoscopia e histeroscopia — en Tlalnepantla, Estado de México.
          </p>
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "var(--fs-xs)", margin: 0 }}>Ginecología y Obstetricia · Cirugía endoscópica</p>
        </div>
        <div>
          <div style={{ color: "#fff", fontWeight: 600, fontSize: "var(--fs-sm)", marginBottom: "14px" }}>Navegación</div>
          {nav.map(([l, id]) => (
            <a key={id} href={"#" + id} onClick={(e) => { e.preventDefault(); go(id); }}
              style={{ display: "block", color: "var(--text-on-dark-dim)", fontSize: "var(--fs-sm)", textDecoration: "none", padding: "4px 0" }}>{l}</a>
          ))}
        </div>
        <div>
          <div style={{ color: "#fff", fontWeight: 600, fontSize: "var(--fs-sm)", marginBottom: "14px" }}>Contacto</div>
          <p style={{ fontSize: "var(--fs-sm)", margin: "0 0 8px" }}>+52 55 2839 4494</p>
          <p style={{ fontSize: "var(--fs-sm)", margin: "0 0 8px" }}>drlorenzanarosete.gyo@gmail.com</p>
          <p style={{ fontSize: "var(--fs-sm)", margin: 0 }}>@ginecologolorenzanarosete</p>
        </div>
        <div>
          <div style={{ color: "#fff", fontWeight: 600, fontSize: "var(--fs-sm)", marginBottom: "14px" }}>Ubicación</div>
          <p style={{ fontSize: "var(--fs-sm)", margin: "0 0 10px" }}><strong style={{ color: "#fff" }}>Star Médica Tlalnepantla</strong><br />Av. Sor Juana Inés de la Cruz 280, Cons. 1010</p>
          <p style={{ fontSize: "var(--fs-sm)", margin: 0 }}>Lun–Vie 16:00–20:00 · Sáb 10:00–14:00</p>
        </div>
      </div>
      <div style={{ maxWidth: "var(--container)", margin: "32px auto 0", paddingTop: "20px", borderTop: "1px solid var(--border-on-dark)", display: "flex", justifyContent: "space-between", fontSize: "var(--fs-xs)" }} className="footer-base">
        <span>© 2026 Dr. Juan Luis Lorenzana Rosete · Consulta segura</span>
        <span style={{ display: "flex", alignItems: "center", gap: "7px" }}>
          <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "var(--green-600)" }} /> Sistema operativo · Agenda disponible
        </span>
      </div>
    </footer>
  );
}
window.Footer = Footer;

/* ───────── App (composition) ───────── */
function App() {
  // Guard against a load-order race: the DS bundle (window.MasPacientesDesignSystem_727152)
  // may not have executed when App first mounts. Render nothing until it's ready, then re-render.
  const [ready, setReady] = React.useState(!!window.MasPacientesDesignSystem_727152);
  React.useEffect(() => {
    if (ready) return;
    const id = setInterval(() => {
      if (window.MasPacientesDesignSystem_727152) { setReady(true); clearInterval(id); }
    }, 30);
    return () => clearInterval(id);
  }, [ready]);
  if (!ready) return null;

  const scrollToBooking = () => {
    const el = document.getElementById("agenda");
    if (el) window.scrollTo({ top: el.offsetTop - 60, behavior: "smooth" });
  };
  return (
    React.createElement(React.Fragment, null,
      React.createElement(Header, { onBook: scrollToBooking }),
      React.createElement(Hero, { onBook: scrollToBooking }),
      React.createElement(Services, null),
      React.createElement(About, null),
      React.createElement(Approach, null),
      React.createElement(Testimonials, null),
      React.createElement(Locations, null),
      React.createElement(Booking, null),
      React.createElement(Footer, null)
    )
  );
}
window.App = App;
