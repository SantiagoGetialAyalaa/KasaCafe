const INSTAGRAM = "https://instagram.com/kasacafe";
const WHATSAPP = "https://wa.me/573118684691?text=Hola%20KASA%20Tradici%C3%B3n%2C%20quiero%20pedir%20un%20caf%C3%A9%20de%20250g.";

export default function Home() {
  return (
    <main>
      <nav className="nav">
        <a className="brand" href="#inicio" aria-label="KASA Tradición">
          <span className="bean">◐</span>
          <span>KASA <small>TRADICIÓN</small></span>
        </a>

        <div className="navlinks">
          <a href="#historia">Nuestra historia</a>
          <a href="#cafe">El café</a>
          <a href="#futuro">Lo que viene</a>
        </div>

        <a
          className="nav-cta"
          href={WHATSAPP}
          target="_blank"
          rel="noreferrer"
        >
          Pedir café
        </a>
      </nav>

      <section id="inicio" className="hero">
        <div className="hero-copy">
          <p className="eyebrow">LOS ANDES · NARIÑO · COLOMBIA</p>

          <h1>
            Un café.
            <br />
            <em>Nuestra historia.</em>
          </h1>

          <p className="hero-text">
            Café 100% colombiano nacido en nuestra familia y cultivado en las
            montañas de Los Andes, Nariño.
          </p>

          <div className="actions">
            <a
              className="button button-gold"
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
            >
              Quiero mi KASA <span>↗</span>
            </a>

            <a className="button button-ghost" href="#historia">
              Conoce nuestra historia
            </a>
          </div>
        </div>

        <div className="hero-art">
          <div className="glow" />

          <img
            src="/images/casaprincipal.png"
            alt="Empaque de café KASA Tradición"
          />
        </div>
      </section>

      <section className="origin">
        <div className="origin-image">
          <img
            src="/images/kasa-grid.png"
            alt="Paisaje cafetero de Los Andes, Nariño"
          />
        </div>

        <div className="origin-copy">
          <p className="eyebrow">DE DONDE VENIMOS</p>

          <h2>
            Entre montañas,
            <br />
            <em>nace KASA.</em>
          </h2>

          <p>
            Hay lugares donde el café no es solamente café. Es tierra, familia,
            paciencia y una forma de vivir. KASA nace en Los Andes, Nariño,
            desde la historia de la Familia Díaz.
          </p>

          <p>
            Queremos llevar esa sensación hasta tu taza: un café de origen,
            hecho con respeto por el grano y por las personas que hacen posible
            cada cosecha.
          </p>

          <div className="signature">
            Familia Díaz <span>✦</span>
          </div>
        </div>
      </section>

      <section id="cafe" className="product-section">
        <div className="section-heading">
          <p className="eyebrow">NUESTRO PRIMER CAFÉ</p>

          <h2>
            El ritual empieza <em>en casa.</em>
          </h2>

          <p>
            Una presentación pensada para disfrutar despacio y compartir.
          </p>
        </div>

        <div className="product-card">
          <div className="product-photo">
            <img
              src="/images/kasa-ad.png"
              alt="Café KASA Tradición y taza de café"
            />
          </div>

          <div className="product-info">
            <span className="tag">CAFÉ DE ORIGEN</span>

            <h3>KASA Tradición</h3>

            <p className="product-desc">
              Café 100% colombiano · Los Andes, Sotomayor · Nariño
            </p>

            <div className="specs">
              <div>
                <strong>250 g</strong>
                <span>Presentación</span>
              </div>

              <div>
                <strong>Medio</strong>
                <span>Tueste</span>
              </div>

              <div>
                <strong>Colombia</strong>
                <span>Origen</span>
              </div>
            </div>

            <p className="note">
              ¿Quieres el tuyo? Escríbenos directamente y te contamos
              disponibilidad y opciones de envío.
            </p>

            <a
              className="button button-dark"
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
            >
              Comprar por WhatsApp <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      <section id="historia" className="story">
        <div className="story-copy">
          <p className="eyebrow">UNA MARCA DE FAMILIA</p>

          <h2>
            No queremos vender
            <br />
            <em>solo café.</em>
          </h2>

          <p>
            Queremos construir una marca que se sienta cercana incluso cuando
            crezca. Una KASA que recuerde que detrás de cada grano hay personas,
            tierra y una historia que vale la pena contar.
          </p>

          <p>
            Este es apenas el comienzo de un proyecto que estamos construyendo
            juntos, paso a paso.
          </p>
        </div>

        <div className="kasita-card">
          <img
            src="/images/kasita.png"
            alt="Kasita, mascota de KASA Tradición"
          />

          <div>
            <span>CONOCE A</span>
            <strong>Kasita</strong>
            <p>El alma alegre de nuestro café.</p>
          </div>
        </div>
      </section>

      <section id="futuro" className="future">
        <div className="future-inner">
          <p className="eyebrow">ESTO APENAS COMIENZA</p>

          <h2>
            Lo que viene
            <br />
            <em>nos emociona.</em>
          </h2>

          <p>
            Nuevas presentaciones, experiencias alrededor del café y muchas
            historias de nuestra tierra. Queremos que KASA crezca contigo.
          </p>

          <div className="future-list">
            <span>
              <b>01</b>
              Nuevas formas de disfrutar KASA
            </span>

            <span>
              <b>02</b>
              Historias desde nuestro origen
            </span>

            <span>
              <b>03</b>
              Una comunidad alrededor del café
            </span>
          </div>
        </div>
      </section>

      <section className="final-cta">
        <p className="eyebrow">¿NOS TOMAMOS UN CAFÉ?</p>

        <h2>
          Lleva un pedacito
          <br />
          <em>de nuestra KASA.</em>
        </h2>

        <a
          className="button button-gold"
          href={WHATSAPP}
          target="_blank"
          rel="noreferrer"
        >
          Pedir 250 g por WhatsApp <span>↗</span>
        </a>

        <p className="social">
          También estamos en{" "}
          <a
            href={INSTAGRAM}
            target="_blank"
            rel="noreferrer"
          >
            @kasacafe
          </a>
        </p>
      </section>

      <footer>
        <div className="footer-brand">
          <span className="bean">◐</span>
          <strong>KASA</strong>
          <small>TRADICIÓN</small>
        </div>

        <p>Un café, nuestra historia.</p>

        <div className="footer-links">
          <a
            href={INSTAGRAM}
            target="_blank"
            rel="noreferrer"
          >
            Instagram
          </a>

          <a
            href={WHATSAPP}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>
        </div>

        <small>
          © {new Date().getFullYear()} KASA Tradición · Familia Díaz
        </small>
      </footer>
    </main>
  );
}